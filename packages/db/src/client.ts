import type { PrismaClient } from "./generated/prisma/client";

const g = globalThis as unknown as {
	__replevy_db: PrismaClient | undefined;
};

export function createDbClient(create: () => PrismaClient): PrismaClient {
	if (!g.__replevy_db) {
		g.__replevy_db = create();
	}
	return g.__replevy_db;
}
