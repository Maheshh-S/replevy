"use client";

import type { ReportStatus } from "@reimbursex/db";
import { Separator, Skeleton, StatusBadge, Stepper } from "@reimbursex/ui";
import { format } from "date-fns";
import { CornerDownRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import type React from "react";
import { CurrencyAmount } from "@/components/currency-amount";
import { reportStatusKeys, useReportStatusLabel } from "@/lib/i18n-labels";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";

function ExpensesHeader({
	className,
	reportId,
	...props
}: React.ComponentProps<"header"> & {
	reportId: string;
}) {
	const tHeader = useTranslations("modules.review.header");
	const tDetails = useTranslations("modules.report.details");
	const {
		data: review,
		error,
		isPending,
	} = api.report.review.useQuery({
		id: reportId,
	});

	if (isPending) {
		return <HeaderLoading className={className} {...props} />;
	}

	const errorMessage = error?.message;
	const report = review?.report;

	if (errorMessage) {
		return (
			<header
				className={cn("flex flex-col items-start gap-1", className)}
				data-slot="expenses-header-error"
				{...props}
			>
				<p className="font-medium text-destructive text-sm">
					{tHeader("loadErrorTitle")}
				</p>
				<p className="text-muted-foreground text-xs">{errorMessage}</p>
			</header>
		);
	}

	if (!report) {
		return null;
	}

	return (
		<header className={cn("", className)} data-slot="review-header" {...props}>
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<div className="flex flex-wrap items-center gap-3">
						<h1 className="font-medium text-2xl text-foreground">
							<span className="me-2 font-mono text-lg text-muted-foreground tabular-nums">
								<bdi dir="ltr">#{report.tag}</bdi>
							</span>
							{report.title}
						</h1>
						<ReviewStatusBadge status={report.status} />
					</div>
					<p className="mt-2 font-mono text-muted-foreground text-xs">
						<bdi dir="ltr">
							#{report.tag} · {format(report.createdAt, "dd.MM.yyyy")} ·{" "}
							{report.owner.name}
						</bdi>
					</p>
					<div className="mt-3 flex items-start justify-start gap-2">
						<CornerDownRightIcon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
						<p className="max-w-prose text-muted-foreground text-sm">
							{report.description ? (
								report.description
							) : (
								<span className="italic">{tHeader("noDescription")}</span>
							)}
						</p>
					</div>
				</div>
				<div className="text-end">
					<p className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
						<bdi dir="ltr">{tDetails("sum")}</bdi>
					</p>
					<p className="mt-1 font-mono text-4xl text-foreground tabular-nums">
						<bdi dir="ltr">
							<CurrencyAmount amount={review.totalAmount} />
						</bdi>
					</p>
				</div>
			</div>
			<ReportLifecycleStepper status={report.status} />
		</header>
	);
}

const LIFECYCLE_STATUSES = [
	"DRAFT",
	"PENDING_APPROVAL",
	"NEEDS_REVISION",
	"ACCEPTED",
	"REJECTED",
	"PAID",
] as const satisfies readonly ReportStatus[];

/** Duplicated from the member detail stepper pattern (report-header.tsx). */
function ReportLifecycleStepper({ status }: { status: ReportStatus }) {
	const tStatus = useTranslations("enums.reportStatus");
	const steps = LIFECYCLE_STATUSES.map((s) => ({
		key: s,
		label: tStatus(reportStatusKeys[s]),
	}));
	const current = LIFECYCLE_STATUSES.indexOf(status);

	return (
		<div className="mt-8">
			<div className="overflow-x-auto pb-1">
				<Stepper current={current} steps={steps} />
			</div>
			<Separator className="mt-6" />
		</div>
	);
}

function ReviewStatusBadge({ status }: { status: ReportStatus }) {
	const label = useReportStatusLabel(status);
	return <StatusBadge label={label} size="sm" state={status} />;
}

function HeaderLoading({
	className,
	...props
}: React.ComponentProps<"header">) {
	return (
		<header
			className={cn("flex flex-wrap items-start justify-between gap-6", className)}
			data-slot="header-loading"
			{...props}
		>
			<Skeleton className="size-8 md:size-10" />
			<div className="grow">
				<Skeleton className="h-10 w-full max-w-96" />
				<Skeleton className="mt-2 h-6 w-full max-w-64" />
			</div>
			<Skeleton className="h-8 w-32" />
		</header>
	);
}

export { ExpensesHeader };
