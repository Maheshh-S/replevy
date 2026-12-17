"use client";

import {
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	Skeleton,
} from "@reimbursex/ui";
import { keepPreviousData } from "@tanstack/react-query";
import { format } from "date-fns";
import { useTranslations } from "next-intl";
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";
import { useReportingStore } from "../state/reporting.store";
import {
	ReportingCard,
	ReportingCardBody,
	ReportingCardDescription,
	ReportingCardHeader,
	ReportingCardTitle,
} from "./reporting-card";
import { determineChartGranularity } from "./reporting-reports-timeline";

/**
 * Reports over time — count (not money) per period from
 * `reporting.reportsOverTime`. Mirrors the money timeline's anatomy with a
 * Geist Mono count total; keyboard inspection is not wired here (the region
 * is a plain chart with an aria-label — the money timeline keeps the
 * pattern-1 keyboard interaction).
 */
function ReportingReportsOverTime({
	className,
	...props
}: React.ComponentProps<"div">) {
	const t = useTranslations("modules.reporting.timeline");
	const tCommon = useTranslations("modules.reporting.common");
	const dates = useReportingStore((state) => state.dates);

	const query = api.reporting.reportsOverTime.useQuery(
		{
			startDate: dates.start,
			endDate: dates.end,
			granularity: determineChartGranularity(dates.start, dates.end),
		},
		{ placeholderData: keepPreviousData },
	);

	const chartConfig = {
		count: {
			label: t("chart.countTitle"),
			color: "var(--color-cyan-signal-ink)",
		},
	} satisfies ChartConfig;

	if (query.isPending) {
		return (
			<div
				className={cn("rounded-sm bg-card p-4", className)}
				data-slot="reporting-reports-over-time"
				{...props}
			>
				<Skeleton className="h-4 w-32" />
				<Skeleton className="mt-6 h-48 w-full" />
			</div>
		);
	}

	if (query.error) {
		return <p>{tCommon("loadError")}</p>;
	}

	const chartData = query.data.series.map((point) => ({
		date: format(point.periodStart, "dd.MM."),
		count: point.count,
	}));

	return (
		<ReportingCard
			className={className}
			data-fetching={query.isFetching}
			data-slot="reporting-reports-over-time"
			{...props}
		>
			<ReportingCardHeader className="flex flex-wrap items-start justify-between gap-4">
				<div className="space-y-2">
					<ReportingCardDescription>
						{t("chart.countTitle")}
					</ReportingCardDescription>
					<ReportingCardTitle>
						<span className="font-mono tabular-nums">
							<bdi dir="ltr">{query.data.total}</bdi>
						</span>
					</ReportingCardTitle>
				</div>
			</ReportingCardHeader>
			<ReportingCardBody>
				{query.data.total === 0 ? (
					<p className="py-10 text-center text-[13px] text-muted-foreground">
						{t("chart.countEmpty")}
					</p>
				) : (
					<ChartContainer className="mt-6 h-48 w-full" config={chartConfig}>
						<LineChart
							accessibilityLayer
							aria-label={t("chart.countTitle")}
							data={chartData}
							margin={{ left: 32, right: 32 }}
						>
							<CartesianGrid vertical={false} />
							<XAxis axisLine={false} dataKey="date" tickLine={false} tickMargin={8} />
							<ChartTooltip
								content={<ChartTooltipContent hideLabel />}
								cursor={false}
							/>
							<Line
								dataKey="count"
								dot={false}
								stroke="var(--color-count)"
								strokeWidth={2}
								type="linear"
							/>
						</LineChart>
					</ChartContainer>
				)}
			</ReportingCardBody>
		</ReportingCard>
	);
}

export { ReportingReportsOverTime };
