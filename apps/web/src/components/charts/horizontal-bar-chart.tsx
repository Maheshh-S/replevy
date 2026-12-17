// biome-ignore-all lint/a11y/noNoninteractiveTabindex: pattern 1 keyboard
// inspection — each data row is a focusable, self-describing point; there
// is no interactive action on it.
"use client";

import { cn } from "@/lib/utils";

export type HorizontalBarDatum = {
	/** Stable key for the row. */
	key: string;
	/** Category label, shown at the start of the row. */
	label: string;
	/** Pre-formatted value (money/count) shown at the row end in Geist Mono. */
	formattedValue: string;
	/** Raw value used to scale the bar against `max`. */
	value: number;
};

export type HorizontalBarChartProps = Omit<
	React.ComponentProps<"ul">,
	"aria-label"
> & {
	data: ReadonlyArray<HorizontalBarDatum>;
	/** Accessible name for the whole chart (role="list" wrapper). */
	"aria-label": string;
	/** Scale ceiling; defaults to the largest value in `data`. */
	max?: number;
};

/**
 * HorizontalBarChart — pattern 1's single-series category breakdown
 * (DESIGN.md avoids pie). Ink fill on a muted track, label left, Geist Mono
 * value right, one accent, hairline-free rows on surface-hover. Every row is
 * focusable and self-describing, so the chart is keyboard- and
 * screen-reader-readable without a separate data table.
 */
export function HorizontalBarChart({
	data,
	max,
	className,
	...props
}: HorizontalBarChartProps) {
	const ceiling = max ?? Math.max(1, ...data.map((d) => d.value));

	const { "aria-label": ariaLabel, ...rest } = props;

	return (
		<ul
			aria-label={ariaLabel}
			className={cn("flex flex-col gap-1", className)}
			data-slot="horizontal-bar-chart"
			{...rest}
		>
			{data.map((datum) => {
				const pct = Math.max(0, Math.min(100, (datum.value / ceiling) * 100));
				return (
					<li
						aria-label={`${datum.label}: ${datum.formattedValue}`}
						className={cn(
							"flex items-center gap-3 rounded-md px-2 py-2 transition-colors",
							"hover:bg-surface-hover focus-visible:bg-surface-hover focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2",
						)}
						data-slot="horizontal-bar-row"
						key={datum.key}
						tabIndex={0}
					>
						<span className="w-40 shrink-0 truncate font-medium text-[13px] text-foreground">
							{datum.label}
						</span>
						<span
							aria-hidden="true"
							className="relative h-2 min-w-8 flex-1 overflow-hidden rounded-full bg-muted"
						>
							<span
								className="absolute inset-y-0 start-0 rounded-full bg-cyan-signal-ink"
								style={{ width: `${pct}%` }}
							/>
						</span>
						<span className="w-24 shrink-0 text-end font-mono text-[13px] text-foreground tabular-nums">
							<bdi dir="ltr">{datum.formattedValue}</bdi>
						</span>
					</li>
				);
			})}
		</ul>
	);
}
