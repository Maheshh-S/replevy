import { env } from "@/env";

export interface FxQuote {
	from: string;
	to: string;
	rate: number;
	source:
		| "identity"
		| "redis-cache"
		| "live-frankfurter"
		| "live-er-api"
		| "fallback";
	fetchedAt: string;
}

const STATIC_USD_RATES: Record<string, number> = {
	USD: 1,
	INR: 84.5,
	EUR: 0.92,
	GBP: 0.79,
	SGD: 1.34,
	AED: 3.6725,
	JPY: 152.0,
	CAD: 1.4,
	AUD: 1.54,
};

const MEMORY_RATE_TTL_MS = 15 * 60 * 1000;
const memoryTableCache = new Map<
	string,
	{ rates: Record<string, number>; expiresAt: number }
>();

function getStaticFallbackRate(from: string, to: string): number {
	const fromUsd = STATIC_USD_RATES[from] ?? 1;
	const toUsd = STATIC_USD_RATES[to] ?? 1;
	return Number((toUsd / fromUsd).toFixed(6));
}

function buildStaticFallbackTable(
	base: string,
	codes: readonly string[],
): Record<string, number> {
	const rates: Record<string, number> = { [base]: 1 };
	for (const raw of codes) {
		const code = raw.trim().toUpperCase();
		rates[code] = code === base ? 1 : getStaticFallbackRate(base, code);
	}
	return rates;
}

async function getRedisCachedRate(key: string): Promise<FxQuote | null> {
	if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return null;
	try {
		const res = await fetch(
			`${env.UPSTASH_REDIS_REST_URL}/get/${encodeURIComponent(key)}`,
			{
				headers: {
					Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
				},
				signal: AbortSignal.timeout(1500),
			},
		);
		if (!res.ok) return null;
		const data = (await res.json()) as { result?: string | null };
		if (!data.result) return null;
		return JSON.parse(data.result) as FxQuote;
	} catch {
		return null;
	}
}

async function setRedisCachedRate(key: string, quote: FxQuote): Promise<void> {
	if (!env.UPSTASH_REDIS_REST_URL || !env.UPSTASH_REDIS_REST_TOKEN) return;
	try {
		await fetch(
			`${env.UPSTASH_REDIS_REST_URL}/set/${encodeURIComponent(key)}/${encodeURIComponent(JSON.stringify(quote))}/EX/3600`,
			{
				method: "POST",
				headers: {
					Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
				},
				signal: AbortSignal.timeout(1500),
			},
		);
	} catch {
		// Non-blocking cache write
	}
}

/**
 * Resolves live FX conversion rate from `from` (ISO 4217) to `to` (ISO 4217).
 * Uses Upstash Redis (60 min TTL) -> Frankfurter/ECB -> Open ER API -> static fallback.
 */
export async function getExchangeRate(
	rawFrom: string,
	rawTo: string,
): Promise<FxQuote> {
	const from = rawFrom.trim().toUpperCase();
	const to = rawTo.trim().toUpperCase();
	const now = new Date().toISOString();

	if (from === to) {
		return { from, to, rate: 1, source: "identity", fetchedAt: now };
	}

	const cacheKey = `fx:${from}:${to}`;
	const cached = await getRedisCachedRate(cacheKey);
	if (cached) {
		return { ...cached, source: "redis-cache" };
	}

	try {
		const res = await fetch(
			`https://api.frankfurter.app/latest?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`,
			{ signal: AbortSignal.timeout(2500) },
		);
		if (res.ok) {
			const data = (await res.json()) as { rates?: Record<string, number> };
			const rate = data.rates?.[to];
			if (typeof rate === "number" && rate > 0) {
				const quote: FxQuote = {
					from,
					to,
					rate: Number(rate.toFixed(6)),
					source: "live-frankfurter",
					fetchedAt: now,
				};
				void setRedisCachedRate(cacheKey, quote);
				return quote;
			}
		}
	} catch {
		// Try secondary provider
	}

	try {
		const res = await fetch(
			`https://open.er-api.com/v6/latest/${encodeURIComponent(from)}`,
			{ signal: AbortSignal.timeout(2500) },
		);
		if (res.ok) {
			const data = (await res.json()) as { rates?: Record<string, number> };
			const rate = data.rates?.[to];
			if (typeof rate === "number" && rate > 0) {
				const quote: FxQuote = {
					from,
					to,
					rate: Number(rate.toFixed(6)),
					source: "live-er-api",
					fetchedAt: now,
				};
				void setRedisCachedRate(cacheKey, quote);
				return quote;
			}
		}
	} catch {
		// Fall back to static table
	}

	return {
		from,
		to,
		rate: getStaticFallbackRate(from, to),
		source: "fallback",
		fetchedAt: now,
	};
}

export function convertAmount(amount: number, rate: number): number {
	return Number((amount * rate).toFixed(2));
}

/**
 * Fetches a full exchange-rate table for `rawBase` in a single upstream request.
 * Uses L1 in-memory cache (15 min) -> L2 Redis (`fx:table:{base}`, 60 min) ->
 * Frankfurter/ECB -> Open ER API -> static fallback.
 */
export async function getExchangeRatesTable(
	rawBase: string,
	codes: readonly string[],
): Promise<Record<string, number>> {
	const base = rawBase.trim().toUpperCase() || "INR";
	const normalizedCodes = codes.map((c) => c.trim().toUpperCase());

	const memHit = memoryTableCache.get(base);
	if (memHit && memHit.expiresAt > Date.now()) {
		return memHit.rates;
	}

	const redisKey = `fx:table:${base}`;
	if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
		try {
			const res = await fetch(
				`${env.UPSTASH_REDIS_REST_URL}/get/${encodeURIComponent(redisKey)}`,
				{
					headers: {
						Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
					},
					signal: AbortSignal.timeout(1200),
				},
			);
			if (res.ok) {
				const data = (await res.json()) as { result?: string | null };
				if (data.result) {
					const parsed = JSON.parse(data.result) as Record<string, number>;
					memoryTableCache.set(base, {
						rates: parsed,
						expiresAt: Date.now() + MEMORY_RATE_TTL_MS,
					});
					return parsed;
				}
			}
		} catch {
			// Fall through to upstream FX fetch
		}
	}

	const normalizeTable = (
		upstreamRates: Record<string, number> | undefined,
	): Record<string, number> => {
		const out: Record<string, number> = { [base]: 1 };
		for (const code of normalizedCodes) {
			if (code === base) {
				out[code] = 1;
			} else {
				const rate = upstreamRates?.[code];
				out[code] =
					typeof rate === "number" && rate > 0
						? Number(rate.toFixed(6))
						: getStaticFallbackRate(base, code);
			}
		}
		return out;
	};

	const persistTable = (rates: Record<string, number>) => {
		memoryTableCache.set(base, {
			rates,
			expiresAt: Date.now() + MEMORY_RATE_TTL_MS,
		});
		if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
			void fetch(
				`${env.UPSTASH_REDIS_REST_URL}/set/${encodeURIComponent(redisKey)}/${encodeURIComponent(JSON.stringify(rates))}/EX/3600`,
				{
					method: "POST",
					headers: {
						Authorization: `Bearer ${env.UPSTASH_REDIS_REST_TOKEN}`,
					},
					signal: AbortSignal.timeout(1200),
				},
			).catch(() => {});
		}
	};

	const targets = normalizedCodes.filter((c) => c !== base).join(",");
	try {
		const res = await fetch(
			`https://api.frankfurter.app/latest?from=${encodeURIComponent(base)}&to=${encodeURIComponent(targets)}`,
			{ signal: AbortSignal.timeout(2200) },
		);
		if (res.ok) {
			const data = (await res.json()) as { rates?: Record<string, number> };
			if (data.rates && Object.keys(data.rates).length > 0) {
				const table = normalizeTable(data.rates);
				persistTable(table);
				return table;
			}
		}
	} catch {
		// Try secondary provider
	}

	try {
		const res = await fetch(
			`https://open.er-api.com/v6/latest/${encodeURIComponent(base)}`,
			{ signal: AbortSignal.timeout(2200) },
		);
		if (res.ok) {
			const data = (await res.json()) as { rates?: Record<string, number> };
			if (data.rates && Object.keys(data.rates).length > 0) {
				const table = normalizeTable(data.rates);
				persistTable(table);
				return table;
			}
		}
	} catch {
		// Fall back to static table
	}

	const fallback = buildStaticFallbackTable(base, normalizedCodes);
	memoryTableCache.set(base, {
		rates: fallback,
		expiresAt: Date.now() + 60_000,
	});
	return fallback;
}
