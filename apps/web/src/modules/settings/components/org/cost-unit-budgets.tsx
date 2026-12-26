"use client";

import { BudgetProgressBar, Skeleton } from "@reimbursex/ui";
import { keepPreviousData } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useCurrency } from "@/components/currency-provider";
import { api } from "@/trpc/react";

/**
 * Budget usage panel for the cost-units settings page — pattern 4 wired to
 * real data: `reporting.byCostUnit` spend per unit (admin procedure, matching
 * this page's admin CRUD) joined with each unit's `budgetLimit`. Only units
 * with a cap render a bar; the rest are skipped, not zeroed.
 */
export function CostUnitBudgets({ className }: { className?: string }) {
	const t = useTranslations("modules.dashboard.spendInsights");
	const { formatConverted } = useCurrency();
	const query = api.reporting.byCostUnit.useQuery(
		{ filters: { logic: "and", rules: [] } },
		{ placeholderData: keepPreviousData },
	);

	const budgeted = (query.data ?? []).filter(
		(row) => row.budgetLimit !== null && row.budgetLimit > 0,
	);

	return (
		<div className={className} data-slot="cost-unit-budgets">
			<h3 className="font-medium text-[15px] text-foreground">
				{t("budgetTitle")}
			</h3>
			{query.isPending ? (
				<div aria-busy="true" className="mt-3 flex flex-col gap-3" role="status">
					<Skeleton className="h-8 w-full rounded-md" />
					<Skeleton className="h-8 w-full rounded-md" />
				</div>
			) : budgeted.length === 0 ? null : (
				<div className="mt-4 flex flex-col gap-5">
					{budgeted.map((row) => (
						<BudgetProgressBar
							cap={row.budgetLimit ?? 0}
							formattedCap={formatConverted(row.budgetLimit ?? 0)}
							formattedUsed={formatConverted(row.amount)}
							key={row.key}
							label={row.label}
							used={row.amount}
						/>
					))}
				</div>
			)}
		</div>
	);
}
