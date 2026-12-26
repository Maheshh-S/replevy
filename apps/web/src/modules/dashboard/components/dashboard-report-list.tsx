"use client";

import type { Report as ReportPrimitive } from "@reimbursex/db";
import {
	Button,
	buttonVariants,
	SheetTrigger,
	Skeleton,
	StatusBadge,
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@reimbursex/ui";
import { format } from "date-fns";
import { ArrowRightIcon, PlusIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { CurrencyAmount } from "@/components/currency-amount";
import { reportStatusKeys } from "@/lib/i18n-labels";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { CreateReport } from "@/modules/report";
import { api } from "@/trpc/react";

type Report = ReportPrimitive & {
	sum: number;
	costUnit?: { tag: string };
};

function DashboardReportList({
	className,
	...props
}: React.ComponentProps<"section">) {
	const { data, isPending, error } = api.report.list.useQuery({
		page: 1,
		pageSize: 5,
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
					<CreateReport>
						<SheetTrigger
							render={
								<Button className="mt-4">
									<PlusIcon /> {t("emptyAction")}
								</Button>
							}
						/>
					</CreateReport>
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
	const tCols = useTranslations("modules.reports.columns");
	const tHeader = useTranslations("modules.dashboard.reportList.header");
	const headClass =
		"font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground";

	return (
		<div className={cn("w-full", className)} data-slot="report-list" {...props}>
			{/* Mobile card list (<640px) */}
			<ul className="space-y-3 sm:hidden">
				{reports.map((report) => (
					<li
						className="rounded-2xl border border-border bg-card p-4"
						key={report.id}
					>
						<div className="flex items-start justify-between gap-3">
							<Link
								className="font-medium text-foreground text-sm"
								href={ROUTES.USER_REPORT_DETAILS(report.id)}
							>
								{report.title}
							</Link>
							<StatusBadge
								label={tStatus(reportStatusKeys[report.status])}
								size="sm"
								state={report.status}
							/>
						</div>
						<div className="mt-2 flex items-baseline justify-between gap-3 font-mono text-muted-foreground text-xs">
							<span>
								<bdi dir="ltr">#{report.tag}</bdi>
								{" · "}
								<bdi dir="ltr">{format(report.createdAt, "dd.MM.yyyy")}</bdi>
								{report.costUnit ? ` · ${report.costUnit.tag}` : ""}
							</span>
							<bdi
								className="font-mono text-foreground text-sm tabular-nums"
								dir="ltr"
							>
								<CurrencyAmount amount={Number(report.sum)} />
							</bdi>
						</div>
					</li>
				))}
			</ul>

			{/* Desktop terrazzo table */}
			<div className="hidden overflow-x-auto sm:block">
				<Table>
					<TableCaption className="sr-only">{tHeader("title")}</TableCaption>
					<TableHeader>
						<TableRow>
							<TableHead className={headClass}>ID</TableHead>
							<TableHead className={headClass}>{tTable("title")}</TableHead>
							<TableHead className={headClass}>{tCols("costUnit.label")}</TableHead>
							<TableHead className={headClass}>{tTable("status")}</TableHead>
							<TableHead className={cn(headClass, "text-end")}>
								{tCols("amount.label")}
							</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{reports.map((report) => (
							<TableRow key={report.id}>
								<TableCell className="font-mono tabular-nums">
									<bdi dir="ltr">#{report.tag}</bdi>
								</TableCell>
								<TableCell>
									<Link
										className="font-medium text-foreground"
										href={ROUTES.USER_REPORT_DETAILS(report.id)}
									>
										{report.title}
									</Link>
								</TableCell>
								<TableCell>
									<span className="font-mono text-muted-foreground text-xs">
										{report.costUnit?.tag ?? "—"}
									</span>
								</TableCell>
								<TableCell>
									<StatusBadge
										label={tStatus(reportStatusKeys[report.status])}
										size="sm"
										state={report.status}
									/>
								</TableCell>
								<TableCell className="text-end font-mono tabular-nums">
									<bdi dir="ltr">
										<CurrencyAmount amount={Number(report.sum)} />
									</bdi>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>
		</div>
	);
}

export { DashboardReportList };
