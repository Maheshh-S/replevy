"use client";

import type React from "react";
import { cn } from "@/lib/utils";
import { ReportActivity } from "@/modules/report/components/report-activity";
import { api } from "@/trpc/react";
import { ReviewAttachments } from "./review-attachments";
import { ReviewDecisionPanel } from "./review-decision-panel";
import { ReviewExpenses } from "./review-expenses";
import { ExpensesHeader } from "./review-header";
import { ReviewInsights } from "./review-insights";
import { ReviewNavbar } from "./review-navbar";
import { ReviewPaidNotice } from "./review-paid-notice";
import { ReviewSidebar } from "./review-sidebar";

function ReviewContent({
	className,
	reportId,
	...props
}: React.ComponentProps<"div"> & { reportId: string }) {
	const {
		data: review,
		error,
		isPending,
	} = api.report.review.useQuery({
		id: reportId,
	});
	const errorMessage = error?.message;

	return (
		<div className={cn("pb-32", className)} {...props}>
			<ReviewNavbar reportId={reportId} />
			<div className="flex flex-col xl:flex-row">
				<div className="mx-auto mt-12 w-full max-w-5xl grow px-8">
					<ReviewPaidNotice className="mb-8" reportId={reportId} />
					<ExpensesHeader reportId={reportId} />
					<ReviewInsights reportId={reportId} />

					<ReviewExpenses
						className="mt-14"
						errorMessage={errorMessage}
						expenses={review?.expenses}
						loading={isPending}
						totalAmount={review?.totalAmount}
					/>
					<ReviewAttachments
						attachments={review?.attachments}
						className="mt-16"
						errorMessage={errorMessage}
						loading={isPending}
					/>
				</div>
				{/* Right rail: audit trail pinned above the decision panel,
				    then properties. On mobile this stacks after the document:
				    audit first, decision second (v2b §9.8). */}
				<div className="w-full shrink-0 border-border xl:w-96 xl:border-l">
					<ReportActivity className="border-b p-8" reportId={reportId} />
					<ReviewDecisionPanel reportId={reportId} />
					<ReviewSidebar className="w-full border-l-0" reportId={reportId} />
				</div>
			</div>
		</div>
	);
}

export { ReviewContent };
