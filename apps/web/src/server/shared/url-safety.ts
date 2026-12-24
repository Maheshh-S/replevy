import dns from "node:dns/promises";
import net from "node:net";

const PRIVATE_IPV4_PATTERNS = [
	/^127\./,
	/^10\./,
	/^192\.168\./,
	/^169\.254\./,
	/^172\.(1[6-9]|2\d|3[0-1])\./,
	/^100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\./, // CGNAT 100.64.0.0/10
	/^0\./,
];

const BLOCKED_HOSTS = new Set([
	"localhost",
	"0.0.0.0",
	"::1",
	"[::1]",
	"::",
	"metadata.google.internal",
	"metadata.goog",
]);

function isPrivateOrReservedIp(rawIp: string): boolean {
	const ip = rawIp.replace(/^\[|\]$/g, "").toLowerCase();
	if (ip === "::1" || ip === "::" || ip === "0.0.0.0") return true;

	// Handle IPv4-mapped IPv6 (e.g. ::ffff:127.0.0.1 or ::ffff:7f00:1)
	if (ip.startsWith("::ffff:")) {
		const mapped = ip.slice(7);
		if (net.isIPv4(mapped)) {
			return PRIVATE_IPV4_PATTERNS.some((re) => re.test(mapped));
		}
		return true;
	}

	if (net.isIPv4(ip)) {
		return PRIVATE_IPV4_PATTERNS.some((re) => re.test(ip));
	}

	if (net.isIPv6(ip)) {
		return (
			ip.startsWith("fc") ||
			ip.startsWith("fd") ||
			ip.startsWith("fe80:") ||
			ip.startsWith("fe90:") ||
			ip.startsWith("fea0:") ||
			ip.startsWith("feb0:")
		);
	}

	return false;
}

/**
 * Validates that an outbound webhook URL is safe from SSRF against loopback,
 * link-local metadata services, obfuscated numeric IPs, and private networks.
 */
export function isSafeExternalUrl(rawUrl: string): {
	ok: boolean;
	reason?: string;
} {
	let parsed: URL;
	try {
		parsed = new URL(rawUrl);
	} catch {
		return { ok: false, reason: "Invalid URL format." };
	}

	const isProd = process.env.NODE_ENV === "production";
	if (isProd && parsed.protocol !== "https:") {
		return {
			ok: false,
			reason: "Webhook URLs must use https:// in production.",
		};
	}
	if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
		return { ok: false, reason: "Only http/https webhook URLs are allowed." };
	}

	const host = parsed.hostname.replace(/^\[|\]$/g, "").toLowerCase();
	if (
		BLOCKED_HOSTS.has(host) ||
		host.endsWith(".local") ||
		host.endsWith(".internal") ||
		host.endsWith(".localhost") ||
		/^0x[0-9a-f]+$/i.test(host) ||
		/^\d+$/.test(host) ||
		/^0\d+\./.test(host) ||
		isPrivateOrReservedIp(host)
	) {
		return {
			ok: false,
			reason: "Private, obfuscated, or loopback webhook hosts are not permitted.",
		};
	}

	return { ok: true };
}

/**
 * Performs static URL validation plus DNS resolution verification to block
 * DNS rebinding to loopback, link-local metadata, or RFC1918 networks.
 */
export async function assertSafeExternalUrlAsync(rawUrl: string): Promise<{
	ok: boolean;
	reason?: string;
}> {
	const staticCheck = isSafeExternalUrl(rawUrl);
	if (!staticCheck.ok) return staticCheck;

	const host = new URL(rawUrl).hostname.replace(/^\[|\]$/g, "");
	if (net.isIP(host)) {
		return isPrivateOrReservedIp(host)
			? { ok: false, reason: "Private IP targets are not permitted." }
			: { ok: true };
	}

	try {
		const records = await dns.lookup(host, { all: true, verbatim: true });
		if (records.length === 0) {
			return { ok: false, reason: "Could not resolve webhook hostname." };
		}
		for (const rec of records) {
			if (isPrivateOrReservedIp(rec.address)) {
				return {
					ok: false,
					reason: "Webhook hostname resolves to a restricted network address.",
				};
			}
		}
		return { ok: true };
	} catch {
		return { ok: false, reason: "Webhook DNS resolution failed." };
	}
}
