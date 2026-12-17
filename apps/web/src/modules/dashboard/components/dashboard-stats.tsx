"use client";

import { Select as SelectPrimitive } from "@base-ui/react";
import {
	Button,
	type ChartConfig,
	ChartContainer,
	ChartTooltip,
	ChartTooltipContent,
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectValue,
	Skeleton,
} from "@reimbursex/ui";
import { format, subDays } from "date-fns";
import { useTranslations } from "next-intl";
import React from "react";
import { CartesianGrid, Line, LineChart, XAxis } from "recharts";
import { CurrencyAmount } from "@/components/currency-amount";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";

function DashboardStats({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("grid gap-8 lg:grid-cols-3", className)}
			data-slot="dashboard-stats"
			{...props}
		>
			<DashboardChart className="lg:col-span-2" />
			<div className="flex flex-col gap-4 pt-2">
				<DashboardCreatedReports />
				<DashboardAcceptedReports />
			</div>
		</div>
	);
}

export const description = "A linear line chart";

const _statistics = [
	{
		value: "submitted",
		label: "Ausgegeben",
	},
	{
		value: "reimbursed",
		label: "Erstattet",
	},
];

type DashboardStat = "submitted" | "reimbursed";

function DashboardChart({ className, ...props }: React.ComponentProps<"div">) {
	const t = useTranslations("modules.dashboard.stats");
	const [stat, setStat] = React.useState<DashboardStat>("submitted");

	const chartConfig = {
		amount: {
			label: t("amount"),
			// v2b data accent: Origin Cyan ink step on light surfaces
			// (#00b3dd is ~2.5:1 on white — below the 3:1 graphical floor).
			color: "var(--color-cyan-signal-ink)",
		},
	} satisfies ChartConfig;

	const { startDate, endDate } = React.useMemo(
		() => ({ endDate: new Date(), startDate: subDays(new Date(), 14) }),
		[],
	);

	const submittedQuery = api.dashboard.submittedStats.useQuery({
		granularity: "day",
		endDate,
		startDate,
	});

	const reimbursedQuery = api.dashboard.reimbursedStats.useQuery({
		granularity: "day",
		endDate,
		startDate,
	});

	const activeQuery = stat === "submitted" ? submittedQuery : reimbursedQuery;

	if (activeQuery.isPending) {
		return (
			<div className={cn("", className)} data-slot="dashboard-chart" {...props}>
				<Skeleton className="mb-4 h-8 w-32" />
				<Skeleton className="h-48 w-full" />
			</div>
		);
	}

	if (activeQuery.error) {
		return <p>{t("error")}</p>;
	}

	const { series, total } = activeQuery.data;

	const chartData = series.map((point) => ({
		date: format(point.periodStart, "dd.MM."),
		amount: point.amount,
	}));

	return (
		<div className={cn("", className)} data-slot="dashboard-chart" {...props}>
			<div className="flex -translate-x-2.5 items-center justify-start gap-2">
				<ChartStatSelector
					select={{
						value: stat,
						onValueChange(value) {
							setStat(value as DashboardStat);
						},
					}}
				/>
			</div>
			<div className="mt-2">
				<p className="font-mono text-body-lg text-foreground tabular-nums">
					<bdi dir="ltr">
						<CurrencyAmount amount={total} />
					</bdi>
				</p>
			</div>
			<ChartContainer className="mt-6 h-48 w-full" config={chartConfig}>
				<LineChart
					accessibilityLayer
					data={chartData}
					margin={{
						left: 12,
						right: 12,
					}}
				>
					<CartesianGrid vertical={false} />
					<XAxis axisLine={false} dataKey="date" tickLine={false} tickMargin={8} />
					<ChartTooltip content={<ChartTooltipContent hideLabel />} cursor={false} />
					<Line
						dataKey="amount"
						dot={false}
						stroke="var(--color-amount)"
						strokeWidth={2}
						type="linear"
					/>
				</LineChart>
			</ChartContainer>
		</div>
	);
}

function ChartStatSelector({
	select,
	...props
}: React.ComponentProps<typeof Button> & {
	select: React.ComponentProps<typeof Select>;
}) {
	const t = useTranslations("modules.dashboard.stats");
	const statItems: { value: DashboardStat; label: string }[] = [
		{ value: "submitted", label: t("submitted") },
		{ value: "reimbursed", label: t("reimbursed") },
	];

	return (
		<Select items={statItems} {...select}>
			<SelectPrimitive.Trigger
				render={
					<Button
						className={"font-medium"}
						disableAnimation
						size={"sm"}
						variant={"ghost"}
						{...props}
					>
						<SelectValue placeholder={t("selectorPlaceholder")} />
					</Button>
				}
			/>
			<SelectContent alignItemWithTrigger={false}>
				<SelectGroup>
					{statItems.map((item) => (
						<SelectItem key={item.value} value={item.value}>
							{item.label}
						</SelectItem>
					))}
				</SelectGroup>
			</SelectContent>
		</Select>
	);
}

function DashboardCreatedReports({
	className,
	...props
}: React.ComponentProps<"div">) {
	const t = useTranslations("modules.dashboard.stats");
	const query = api.dashboard.createdCount.useQuery();

	if (query.isPending) {
		return (
			<div
				className={cn(
					"rounded-2xl border border-border bg-surface-2 p-5",
					className,
				)}
				data-slot="dashboard-created-reports"
				{...props}
			>
				<Skeleton className="h-4 w-24" />
				<Skeleton className="mt-3 h-8 w-32" />
			</div>
		);
	}

	if (query.error) {
		return null;
	}

	const { data } = query;

	return (
		<div
			className={cn(
				"rounded-2xl border border-border bg-surface-2 p-5",
				className,
			)}
			data-slot="dashboard-created-reports"
			{...props}
		>
			<p className="text-[13px] text-muted-foreground">
				{t("createdReportsLabel")}
			</p>
			<p className="mt-2 font-mono text-3xl text-foreground tabular-nums">
				<bdi dir="ltr">{data.count}</bdi>
			</p>
			<p className="mt-1 text-[13px] text-muted-foreground">{t("last365Days")}</p>
		</div>
	);
}
function DashboardAcceptedReports({
	className,
	...props
}: React.ComponentProps<"div">) {
	const t = useTranslations("modules.dashboard.stats");
	const query = api.dashboard.acceptedCount.useQuery();

	if (query.isPending) {
		return (
			<div
				className={cn(
					"rounded-2xl border border-border bg-surface-2 p-5",
					className,
				)}
				data-slot="dashboard-accepted-reports"
				{...props}
			>
				<Skeleton className="h-4 w-24" />
				<Skeleton className="mt-3 h-8 w-32" />
			</div>
		);
	}

	if (query.error) {
		return null;
	}

	const { data } = query;

	return (
		<div
			className={cn(
				"rounded-2xl border border-border bg-surface-2 p-5",
				className,
			)}
			data-slot="dashboard-accepted-reports"
			{...props}
		>
			<p className="text-[13px] text-muted-foreground">
				{t("acceptedReportsLabel")}
			</p>
			<p className="mt-2 font-mono text-3xl text-foreground tabular-nums">
				<bdi dir="ltr">{data.count}</bdi>
			</p>
			<p className="mt-1 text-[13px] text-muted-foreground">{t("last365Days")}</p>
		</div>
	);
}

export { DashboardStats };
