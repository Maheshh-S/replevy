"use client";

import { format } from "date-fns";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { DashboardNavbar } from "./dashboard-navbar";
import { DashboardReportList } from "./dashboard-report-list";
import { DashboardSpendInsights } from "./dashboard-spend-insights";
import { DashboardStats } from "./dashboard-stats";

function DashboardContent({
	className,
	...props
}: React.ComponentProps<"div">) {
	const t = useTranslations("modules.dashboard");

	return (
		<div className={cn("", className)} data-slot="dashboard-content" {...props}>
			<DashboardNavbar />
			<div className="py-12">
				<section className="container">
					<h1 className="font-medium text-2xl text-foreground">
						{t("header.title")}
					</h1>
					<p className="mt-2 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
						<bdi dir="ltr">{format(new Date(), "dd.MM.yyyy")}</bdi>
					</p>
					<div className="mt-8">
						<DashboardStats />
					</div>
				</section>
				<section className="container mt-12">
					<DashboardSpendInsights />
				</section>
				<section className="container mt-20">
					<DashboardReportList />
				</section>
			</div>
		</div>
	);
}

export { DashboardContent };
