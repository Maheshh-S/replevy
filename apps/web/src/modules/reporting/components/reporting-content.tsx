"use client";

import { format } from "date-fns";
import type React from "react";
import { cn } from "@/lib/utils";
import { authClient } from "@/server/better-auth/client";
import { useReportingStore } from "../state/reporting.store";
import { ReportingBanner } from "./reporting-banner";
import { ReportingByCostUnitCard } from "./reporting-by-cost-unit";
import { ReportingByMembersCard } from "./reporting-by-member";
import { ReportingHeader } from "./reporting-header";
import { ReportingNavbar } from "./reporting-navbar";
import { ReportingOverviewCard } from "./reporting-overview";
import { ReportingReportsOverTime } from "./reporting-reports-over-time";
import { ReportingReportsTimeline } from "./reporting-reports-timeline";

function ReportingContent({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div className={cn("", className)} data-slot="reporting-content" {...props}>
			<ReportingNavbar />
			<div className="py-12">
				<ReportingPageHeader />
				<div className="container mb-12">
					<ReportingBanner />
				</div>
				<ReportingHeader />
				<section className="container mt-12">
					<div className="grid gap-2 rounded-xl bg-muted p-2 lg:grid-cols-2 xl:grid-cols-3">
						<ReportingOverviewCard className="lg:col-span-2" />
						<ReportingByMembersCard />

						<ReportingReportsTimeline className="max-sm:row-start-4 lg:col-span-2 lg:max-xl:row-start-2" />
						<ReportingByCostUnitCard />
						<ReportingReportsOverTime className="lg:col-span-2 xl:col-span-3" />
					</div>
				</section>
			</div>
		</div>
	);
}

function ReportingPageHeader() {
	const session = authClient.useSession();
	const organizations = authClient.useListOrganizations();
	const dates = useReportingStore((state) => state.dates);
	const orgName =
		organizations.data?.find(
			(org) => org.id === session.data?.session.activeOrganizationId,
		)?.name ?? "";

	return (
		<div className="container mb-8">
			<h1 className="font-medium text-2xl text-foreground">Reporting</h1>
			<p className="mt-2 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
				{orgName ? (
					<>
						<bdi dir="ltr">{orgName}</bdi>
						{" · "}
					</>
				) : null}
				<bdi dir="ltr">
					{format(dates.start, "dd.MM.yyyy")} – {format(dates.end, "dd.MM.yyyy")}
				</bdi>
			</p>
		</div>
	);
}

export { ReportingContent };
