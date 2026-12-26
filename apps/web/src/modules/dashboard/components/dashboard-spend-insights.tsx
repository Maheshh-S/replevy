"use client";

import { BudgetProgressBar } from "@reimbursex/ui";
import { subMonths } from "date-fns";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { ChartCard } from "@/components/charts/chart-card";
import {
	HorizontalBarChart,
	type HorizontalBarDatum,
} from "@/components/charts/horizontal-bar-chart";
import { SpendTrendChart } from "@/components/charts/spend-trend-chart";
import { useCurrency } from "@/components/currency-provider";
import { api } from "@/trpc/react";

function startOfMonth(date: Date): Date {
	return new Date(date.getFullYear(), date.getMonth(), 1);
}

function monthLabel(date: Date): string {
	return date.toLocaleDateString("en-IN", { month: "short", year: "2-digit" });
}

/**
 * Dashboard spend insights — pattern 1 + pattern 4 wired to the member's own
 * ledger: a 6-month trend (submittedStats, month granularity), a top-5
 * cost-unit breakdown (myCostUnitBreakdown), and budget bars for every
 * breakdown row that has a cap. Empty state when the member has no spend.
 */
export function DashboardSpendInsights({
	className,
	...props
}: React.ComponentProps<"section">) {
	const t = useTranslations("modules.dashboard.spendInsights");
	const { convertFrom, formatConverted } = useCurrency();

	const { startDate, endDate } = useMemo(() => {
		const end = new Date();
		return {
			endDate: end,
			startDate: startOfMonth(subMonths(end, 5)),
		};
	}, []);

	const trendQuery = api.dashboard.submittedStats.useQuery({
		endDate,
		granularity: "month",
		startDate,
	});
	const breakdownQuery = api.dashboard.myCostUnitBreakdown.useQuery();

	const trend = (trendQuery.data?.series ?? []).map((point) => ({
		label: monthLabel(point.periodStart),
		value: convertFrom(point.amount),
		formattedValue: formatConverted(point.amount),
	}));
	const breakdown = breakdownQuery.data ?? [];
	const budgeted = breakdown.filter((row) => row.budgetLimit !== null);
	const hasSpend = (trendQuery.data?.total ?? 0) > 0 || breakdown.length > 0;

	return (
		<section
			className={className}
			data-slot="dashboard-spend-insights"
			{...props}
		>
			<div className="grid gap-6 lg:grid-cols-2">
				<ChartCard meta={t("trendMeta")} title={t("trendTitle")}>
					{trendQuery.isPending ? (
						<div aria-busy="true" className="flex flex-col gap-2" role="status">
							<div className="h-40 w-full rounded-md bg-muted" />
						</div>
					) : hasSpend ? (
						<SpendTrendChart aria-label={t("trendTitle")} data={trend} />
					) : (
						<p className="py-10 text-center text-[13px] text-muted-foreground">
							{t("empty")} ·{" "}
							<Link
								className="font-medium text-foreground underline underline-offset-4"
								href="/reports"
							>
								{t("emptyAction")}
							</Link>
						</p>
					)}
				</ChartCard>
				<ChartCard meta={`${breakdown.length}`} title={t("breakdownTitle")}>
					{breakdownQuery.isPending ? (
						<div aria-busy="true" className="flex flex-col gap-2" role="status">
							<div className="h-40 w-full rounded-md bg-muted" />
						</div>
					) : breakdown.length > 0 ? (
						<HorizontalBarChart
							aria-label={t("breakdownTitle")}
							data={breakdown.map(
								(row): HorizontalBarDatum => ({
									key: row.costUnitId,
									label: row.costUnitName,
									value: convertFrom(row.total),
									formattedValue: formatConverted(row.total),
								}),
							)}
						/>
					) : (
						<p className="py-10 text-center text-[13px] text-muted-foreground">
							{t("empty")} ·{" "}
							<Link
								className="font-medium text-foreground underline underline-offset-4"
								href="/reports"
							>
								{t("emptyAction")}
							</Link>
						</p>
					)}
				</ChartCard>
			</div>
			{budgeted.length > 0 ? (
				<ChartCard className="mt-6" title={t("budgetTitle")}>
					<div className="flex flex-col gap-5">
						{budgeted.map((row) => (
							<BudgetProgressBar
								cap={row.budgetLimit ?? 0}
								formattedCap={formatConverted(row.budgetLimit ?? 0)}
								formattedUsed={formatConverted(row.total)}
								key={row.costUnitId}
								label={row.costUnitName}
								used={row.total}
							/>
						))}
					</div>
				</ChartCard>
			) : null}
		</section>
	);
}
