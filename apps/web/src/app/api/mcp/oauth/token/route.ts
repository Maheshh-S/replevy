import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { env } from "@/env";
import {
	createMcpToken,
	verifyOAuthAuthorizationCode,
} from "@/server/mcp/auth";

const CONSUMED_CODES = new Map<string, number>();

async function consumeAuthorizationCodeOnce(code: string): Promise<boolean> {
	const codeHash = crypto.createHash("sha256").update(code).digest("hex");

	if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
		try {
			const res = await fetch(
				`${env.UPSTASH_REDIS_REST_URL}/set/oauth_code:${codeHash}/1/EX/600/NX`,
				{
					method: "POST",
					headers: {
						Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
					},
					signal: AbortSignal.timeout(2500),
				},
			);
			if (res.ok) {
				const data = (await res.json()) as { result?: string | null };
				return data.result === "OK";
			}
		} catch {
			// Fall back to process memory when Redis is unavailable
		}
	}

	const now = Date.now();
	for (const [k, exp] of CONSUMED_CODES.entries()) {
		if (exp < now) CONSUMED_CODES.delete(k);
	}
	if (CONSUMED_CODES.has(codeHash)) return false;
	CONSUMED_CODES.set(codeHash, now + 600_000);
	return true;
}

export async function POST(req: Request) {
	const contentType = req.headers.get("content-type") ?? "";
	let params: Record<string, string> = {};

	if (contentType.includes("application/x-www-form-urlencoded")) {
		const text = await req.text();
		params = Object.fromEntries(new URLSearchParams(text).entries());
	} else {
		const json = (await req.json().catch(() => ({}))) as Record<string, unknown>;
		for (const [k, v] of Object.entries(json)) {
			if (typeof v === "string") params[k] = v;
		}
	}

	const grantType = params.grant_type;
	const code = params.code ?? "";
	const redirectUri = params.redirect_uri ?? "";
	const codeVerifier = params.code_verifier ?? "";

	if (grantType !== "authorization_code" || !code || !codeVerifier) {
		return NextResponse.json({ error: "invalid_request" }, { status: 400 });
	}

	const verifiedCode = verifyOAuthAuthorizationCode(code);
	if (!verifiedCode || verifiedCode.redirectUri !== redirectUri) {
		return NextResponse.json({ error: "invalid_grant" }, { status: 400 });
	}

	const computedChallenge = crypto
		.createHash("sha256")
		.update(codeVerifier)
		.digest("base64url");

	const a = Buffer.from(computedChallenge);
	const b = Buffer.from(verifiedCode.codeChallenge);
	if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
		return NextResponse.json({ error: "invalid_grant" }, { status: 400 });
	}

	const unused = await consumeAuthorizationCodeOnce(code);
	if (!unused) {
		return NextResponse.json({ error: "invalid_grant" }, { status: 400 });
	}

	const accessToken = createMcpToken(
		verifiedCode.userId,
		verifiedCode.organizationId,
	);

	return NextResponse.json(
		{
			access_token: accessToken,
			token_type: "Bearer",
			expires_in: 60 * 60 * 24 * 30,
			scope: "mcp:tools mcp:read mcp:write",
		},
		{
			headers: {
				"Cache-Control": "no-store, max-age=0",
				Pragma: "no-cache",
			},
		},
	);
}
