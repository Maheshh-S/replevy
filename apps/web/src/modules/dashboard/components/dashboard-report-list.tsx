"use client";

import type { Report as ReportPrimitive } from "@reimbursex/db";
import { buttonVariants, Skeleton } from "@reimbursex/ui";
import { format } from "date-fns";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CurrencyAmount } from "@/components/currency-amount";
import { reportStatusKeys } from "@/lib/i18n-labels";
import { StatusIcons } from "@/lib/icons";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";

type Report = ReportPrimitive & {
	sum: number;
};

function DashboardReportList({
	className,
	...props
}: React.ComponentProps<"section">) {
	const { data, isPending, error } = api.report.list.useQuery({
		page: 1,
		pageSize: 10,
	});

	const t = useTranslations("modules.dashboard.reportList");

	if (isPending) {
		return (
			<section
				className={cn("max-w-full space-y-4", className)}
				data-slot="dashboard-report-list"
				{...props}
			>
				<ReportListHeader />
				<Skeleton className="min-h-24 w-full" />
			</section>
		);
	}

	if (!data || error) {
		return (
			<section
				className={cn("space-y-4", className)}
				data-slot="dashboard-report-list"
				{...props}
			>
				<ReportListHeader />
				<div className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-md border border-dashed px-6 py-10">
					<p className="text-center font-medium text-destructive text-sm">
						{t("loadErrorTitle")}
					</p>
					<p className="text-center text-xs">
						{error?.message ?? t("loadErrorFallback")}
					</p>
				</div>
			</section>
		);
	}

	const { reports } = data;

	if (reports.length === 0) {
		return (
			<section
				className={cn("space-y-4", className)}
				data-slot="dashboard-report-list"
				{...props}
			>
				<ReportListHeader />
				<div className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-md border border-dashed px-6 py-10">
					<p className="text-center font-medium text-sm">{t("emptyTitle")}</p>
					<p className="text-center text-muted-foreground text-xs">
						{t("emptyDescription")}
					</p>
				</div>
			</section>
		);
	}

	return (
		<section
			className={cn("space-y-4", className)}
			data-slot="dashboard-report-list"
			{...props}
		>
			<ReportListHeader />
			<ReportList reports={reports} />
		</section>
	);
}

function ReportListHeader({
	className,
	...props
}: React.ComponentProps<"div">) {
	const t = useTranslations("modules.dashboard.reportList.header");

	return (
		<div
			className={cn("flex items-center justify-between gap-2", className)}
			data-slot="component"
			{...props}
		>
			<p className="font-medium">{t("title")}</p>
			<Link
				className={cn(
					buttonVariants({ variant: "ghost", size: "sm" }),
					"text-muted-foreground hover:text-foreground",
				)}
				href={ROUTES.USER_REPORTS_LIST()}
			>
				{t("viewAll")} <ArrowRightIcon className="size-3.5" />
			</Link>
		</div>
	);
}

function ReportList({
	className,
	reports,
	...props
}: React.ComponentProps<"div"> & { reports: Report[] }) {
	const tStatus = useTranslations("enums.reportStatus");
	const tTable = useTranslations("modules.dashboard.reportList.table");

	return (
		<div
			className={cn("w-full overflow-x-auto bg-white", className)}
			data-slot="report-list"
			{...props}
		>
			<table className="w-full">
				<thead>
					<tr className="bg-surface-2">
						<th className="rounded-l-md px-3 py-2 text-start font-medium text-muted-foreground text-xs">
							{tTable("title")}
						</th>
						<th className="px-3 py-2 text-start font-medium text-muted-foreground text-xs">
							{tTable("date")}
						</th>
						<th className="px-3 py-2 text-start font-medium text-muted-foreground text-xs">
							{tTable("expenses")}
						</th>
						<th className="rounded-r-md px-3 py-2 text-start font-medium text-muted-foreground text-xs">
							{tTable("status")}
						</th>
					</tr>
				</thead>
				<tbody>
					{reports.map((report) => {
						const Icon = StatusIcons[report.status];

						return (
							<tr key={report.id}>
								<td className="px-3 py-3">
									<Link
										className="block font-medium text-foreground text-sm"
										href={ROUTES.USER_REPORT_DETAILS(report.id)}
									>
										{report.title}
									</Link>
								</td>
								<td className="p-3 text-muted-foreground text-sm">
									{format(report.createdAt, "dd.MM.yyyy")}
								</td>
								<td className="p-3 text-muted-foreground text-sm tabular-nums">
									<CurrencyAmount amount={Number(report.sum)} />
								</td>
								<td className="p-3">
									<span
										className={cn(
											"flex items-center justify-start gap-1.5 font-medium text-sm",
											report.status === "DRAFT" && "text-muted-foreground",
											report.status === "PENDING_APPROVAL" && "text-status-pending",
											report.status === "NEEDS_REVISION" && "text-status-revision",
											report.status === "ACCEPTED" && "text-status-accepted-ink",
											report.status === "PAID" && "text-foreground",
											report.status === "REJECTED" && "text-destructive",
										)}
									>
										<Icon className="size-3.5 shrink-0" />
										<span className="block shrink-0 text-muted-foreground">
											{tStatus(reportStatusKeys[report.status])}
										</span>
									</span>
								</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}

export { DashboardReportList };
