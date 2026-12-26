import { z } from "zod";
import { SUPPORTED_CURRENCIES } from "@/lib/currency";
import {
	createTRPCRouter,
	protectedProcedure,
	publicProcedure,
} from "@/server/api/trpc";
import {
	convertAmount,
	getExchangeRate,
	getExchangeRatesTable,
} from "@/server/modules/fx/fx.service";

export const fxRouter = createTRPCRouter({
	quote: protectedProcedure
		.input(
			z.object({
				from: z.string().trim().toUpperCase().length(3),
				to: z.string().trim().toUpperCase().length(3),
				amount: z.number().nonnegative().optional(),
			}),
		)
		.query(async ({ input }) => {
			const quote = await getExchangeRate(input.from, input.to);
			return {
				...quote,
				convertedAmount:
					input.amount != null ? convertAmount(input.amount, quote.rate) : undefined,
			};
		}),

	rates: publicProcedure
		.input(
			z
				.object({
					base: z.string().trim().toUpperCase().length(3).default("INR"),
				})
				.optional(),
		)
		.query(async ({ input }) => {
			const base = input?.base ?? "INR";
			const rates = await getExchangeRatesTable(
				base,
				SUPPORTED_CURRENCIES.map((c) => c.code),
			);
			return {
				base,
				rates,
			};
		}),
});
