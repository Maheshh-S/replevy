/**
 * Verifies that a cookie-authenticated browser POST originated from the same
 * origin (or BETTER_AUTH_URL), defending against cross-site request forgery
 * via simple CORS requests (`text/plain` or `formData`).
 */
export function isSameOriginRequest(req: Request): boolean {
	const requestOrigin = new URL(req.url).origin;
	const allowedOrigins = new Set<string>([requestOrigin]);
	const configuredOrigin = process.env.BETTER_AUTH_URL;
	if (configuredOrigin) {
		try {
			allowedOrigins.add(new URL(configuredOrigin).origin);
		} catch {
			// Ignore malformed env fallback
		}
	}

	const originHeader = req.headers.get("origin");
	if (originHeader) {
		return allowedOrigins.has(originHeader);
	}

	const refererHeader = req.headers.get("referer");
	if (refererHeader) {
		try {
			return allowedOrigins.has(new URL(refererHeader).origin);
		} catch {
			return false;
		}
	}

	return false;
}
