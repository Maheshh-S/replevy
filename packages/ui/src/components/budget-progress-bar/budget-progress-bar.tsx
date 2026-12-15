"use client";

import { cn } from "../../lib/cn";

export type BudgetProgressBarProps = React.ComponentProps<"div"> & {
	/** Cost-unit name (Inter 500 13px). */
	label: string;
	/** Formatted spend, e.g. "₹14,500" (pre-formatted by the caller). */
	formattedUsed: string;
	/** Formatted cap, e.g. "₹25,000". */
	formattedCap: string;
	/** Raw spend (drives the fill width). */
	used: number;
	/** Raw cap (the 100% mark; the dashed target line sits here). */
	cap: number;
};

/**
 * BudgetProgressBar — pattern 4: Ink fill on a muted track with the cap
 * marked by a dashed target line; over-budget is a callout row below
 * (Madder text on a hairline rule), never a red bar. Numbers are always
 * "used of cap" in Geist Mono, never percentage-only. Reads naturally in
 * RTL: the fill grows from the start edge via logical positioning.
 */
export function BudgetProgressBar({
	label,
	formattedUsed,
	formattedCap,
	used,
	cap,
	className,
	...props
}: BudgetProgressBarProps) {
	const ceiling = Math.max(used, cap, 1);
	const fillPct = Math.max(0, Math.min(100, (used / ceiling) * 100));
	const capPct = Math.max(0, Math.min(100, (cap / ceiling) * 100));
	const overBudget = used > cap;

	return (
		<div
			className={cn("flex flex-col gap-1.5", className)}
			data-slot="budget-progress-bar"
			{...props}
		>
			<div className="flex items-baseline justify-between gap-3">
				<span className="truncate font-medium text-[13px] text-foreground">
					{label}
				</span>
				<span className="shrink-0 font-mono text-[13px] text-foreground tabular-nums">
					<bdi dir="ltr">
						{formattedUsed} of {formattedCap}
					</bdi>
				</span>
			</div>
			<div
				aria-label={`${label}: ${formattedUsed} of ${formattedCap} used`}
				aria-valuemax={cap}
				aria-valuenow={used}
				className="relative h-2 rounded-full bg-muted"
				role="progressbar"
			>
				{capPct < 100 ? (
					<span
						aria-hidden="true"
						className="absolute inset-y-[-3px] w-0 border-foreground border-s border-dashed"
						style={{ insetInlineStart: `${capPct}%` }}
					/>
				) : null}
				<span
					aria-hidden="true"
					className={cn(
						"absolute inset-y-0 start-0 rounded-full",
						overBudget ? "bg-foreground/70" : "bg-primary",
					)}
					style={{ width: `${fillPct}%` }}
				/>
			</div>
			{overBudget ? (
				<p className="border-border border-t pt-1.5 text-[13px] text-destructive">
					{formattedUsed} exceeds the {formattedCap} cap
				</p>
			) : null}
		</div>
	);
}
