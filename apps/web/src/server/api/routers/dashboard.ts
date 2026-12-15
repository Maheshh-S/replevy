import { createTRPCRouter, orgProcedure } from "@/server/api/trpc";
import {
	dashboardService,
	getStatInputSchema,
	toDashboardServiceContext,
} from "@/server/modules/dashboard";

export const dashboardRouter = createTRPCRouter({
	submittedStats: orgProcedure
		.input(getStatInputSchema)
		.query(({ ctx, input }) =>
			dashboardService.submittedStats(toDashboardServiceContext(ctx), input),
		),

	reimbursedStats: orgProcedure
		.input(getStatInputSchema)
		.query(({ ctx, input }) =>
			dashboardService.reimbursedStats(toDashboardServiceContext(ctx), input),
		),

	createdCount: orgProcedure.query(({ ctx }) =>
		dashboardService.createdCount(toDashboardServiceContext(ctx)),
	),

	acceptedCount: orgProcedure.query(({ ctx }) =>
		dashboardService.acceptedCount(toDashboardServiceContext(ctx)),
	),

	// The member's own top cost units by spend, with each unit's cap — the
	// data behind the dashboard breakdown chart and budget bars. Plain member
	// access: this is the member's own ledger, not org-wide reporting.
	myCostUnitBreakdown: orgProcedure.query(({ ctx }) =>
		dashboardService.myCostUnitBreakdown(toDashboardServiceContext(ctx)),
	),
});
