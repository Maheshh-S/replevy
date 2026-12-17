// biome-ignore-all lint/a11y/noNoninteractiveTabindex: pattern 1 keyboard
// inspection — the region focuses once and arrow keys move between data
// points with live announcements; the chart itself is not interactive.
"use client";

import { useState } from "react";
import {
	CartesianGrid,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from "recharts";
import { cn } from "@/lib/utils";

export type SpendTrendPoint = {
	/** Axis label (pre-formatted, short — e.g. "Nov 4"). */
	label: string;
	value: number;
	/** Pre-formatted value for tooltip and screen-reader announcement. */
	formattedValue: string;
};

export type SpendTrendChartProps = Omit<
	React.ComponentProps<"div">,
	"aria-label"
> & {
	data: ReadonlyArray<SpendTrendPoint>;
	/** Accessible name for the chart region. */
	"aria-label": string;
};

/**
 * SpendTrendChart — pattern 1's trend line: one series in the v2b data
 * accent (Cyan ink step on light surfaces), muted dashed
 * grid, Geist Mono axis labels, Paper tooltip with a hairline ring. Keyboard
 * inspection (borrowed from 21st 37467): Tab focuses the region, arrow keys
 * move between points, and an aria-live region announces the focused value.
 * No draw-in animation — only the global reduced-motion-safe entrance.
 */
export function SpendTrendChart({
	data,
	className,
	...props
}: SpendTrendChartProps) {
	const [activeIndex, setActiveIndex] = useState<number | null>(null);

	const announce =
		activeIndex === null
			? undefined
			: `${data[activeIndex]?.label}: ${data[activeIndex]?.formattedValue}`;

	const move = (delta: number) => {
		setActiveIndex((current) => {
			const base = current ?? 0;
			const next = Math.max(0, Math.min(data.length - 1, base + delta));
			return next;
		});
	};

	const handleKeyDown = (event: React.KeyboardEvent) => {
		if (event.key === "ArrowRight" || event.key === "ArrowUp") {
			event.preventDefault();
			move(1);
		}
		if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
			event.preventDefault();
			move(-1);
		}
	};

	const active = activeIndex === null ? undefined : data[activeIndex];

	return (
		<div
			className={cn("relative", className)}
			data-slot="spend-trend-chart"
			{...props}
		>
			<div
				aria-label={props["aria-label"]}
				onKeyDown={handleKeyDown}
				role="img"
				tabIndex={0}
			>
				<ResponsiveContainer height={220} width="100%">
					<LineChart
						accessibilityLayer
						data={data}
						margin={{ bottom: 4, left: 8, right: 8, top: 8 }}
					>
						<CartesianGrid
							stroke="var(--border)"
							strokeDasharray="2 4"
							vertical={false}
						/>
						<XAxis
							axisLine={false}
							dataKey="label"
							style={{
								fontFamily: "var(--font-geist-mono)",
								fontSize: 12,
								fill: "var(--muted-foreground)",
							}}
							tickLine={false}
							tickMargin={8}
						/>
						<YAxis
							axisLine={false}
							style={{
								fontFamily: "var(--font-geist-mono)",
								fontSize: 12,
								fill: "var(--muted-foreground)",
							}}
							tickFormatter={(value: number) => String(value)}
							tickLine={false}
							width={56}
						/>
						<Tooltip
							content={({ active: tooltipActive, payload }) =>
								tooltipActive && payload?.length ? (
									<div className="rounded-md bg-card px-3 py-2 ring-1 ring-border">
										<p className="font-mono text-[13px] text-foreground tabular-nums">
											<bdi dir="ltr">
												{String(payload[0]?.payload.label)}:{" "}
												{String(payload[0]?.payload.formattedValue)}
											</bdi>
										</p>
									</div>
								) : null
							}
							cursor={{ stroke: "var(--border)", strokeDasharray: "2 4" }}
						/>
						<Line
							activeDot={{
								r: 4,
								fill: "var(--foreground)",
								stroke: "var(--card)",
							}}
							dataKey="value"
							dot={false}
							stroke="var(--color-cyan-signal-ink)"
							strokeWidth={2}
						/>
					</LineChart>
				</ResponsiveContainer>
			</div>
			<p aria-live="polite" className="sr-only">
				{announce}
			</p>
			{active ? (
				<p
					className="mt-1 text-end font-mono text-[13px] text-muted-foreground tabular-nums"
					data-slot="spend-trend-focus"
				>
					<bdi dir="ltr">
						{active.label}: {active.formattedValue}
					</bdi>
				</p>
			) : null}
		</div>
	);
}
