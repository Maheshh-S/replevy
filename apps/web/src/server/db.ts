import { PrismaPg } from "@prisma/adapter-pg";
import { createDbClient, PrismaClient } from "@replevy/db";
import { env } from "@/env";

export const db = createDbClient(
	() =>
		new PrismaClient({
			adapter: new PrismaPg({ connectionString: env.DATABASE_URL }),
			log: env.NODE_ENV === "development" ? ["error"] : [],
		}),
);
