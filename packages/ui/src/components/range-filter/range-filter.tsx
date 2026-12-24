"use client";

import { useId, useState } from "react";
import { cn } from "../../lib/cn";

export type RangeFilterValue = { min?: string; max?: string };

export type RangeFilterLabels = {
	apply: string;
	clear: string;
	maxLabel: string;
	maxPlaceholder: string;
	minLabel: string;
	minPlaceholder: string;
};

export type RangeFilterProps = React.ComponentProps<"div"> & {
	/** Currency prefix rendered before each input, from the caller's provider. */
	currencySymbol: string;
	/** Current value (controlled); pass undefined to reset the inputs. */
	value?: RangeFilterValue;
	onApply: (value: RangeFilterValue) => void;
	onClear?: () => void;
	labels: RangeFilterLabels;
};

/**
 * RangeFilter — pattern 3: min/max inputs for a numeric column (Amount).
 * Geist Mono tabular figures at 48px with hairline borders and Ink focus;
 * the caller hosts the popover trigger (usually a column header button).
 */
export function RangeFilter({
	currencySymbol,
	value,
	onApply,
	onClear,
	labels,
	className,
	...props
}: RangeFilterProps) {
	const minId = useId();
	const maxId = useId();
	const [min, setMin] = useState(value?.min ?? "");
	const [max, setMax] = useState(value?.max ?? "");

	const reset = () => {
		setMin("");
		setMax("");
		onClear?.();
	};

	return (
		<div
			className={cn("flex flex-col gap-3 p-3", className)}
			data-slot="range-filter"
			{...props}
		>
			<div className="flex flex-col gap-1">
				<label className="font-medium text-[13px] text-foreground" htmlFor={minId}>
					{labels.minLabel}
				</label>
				<div className="flex h-12 items-center rounded-inputs bg-primary/[0.05] ring-1 ring-sand-wash transition-colors focus-within:ring-1 focus-within:ring-ring">
					<span
						aria-hidden="true"
						className="ps-3 font-mono text-muted-foreground text-sm"
					>
						{currencySymbol}
					</span>
					<input
						className="h-full w-full bg-transparent px-2 font-mono text-foreground text-sm tabular-nums outline-none placeholder:text-base-500"
						id={minId}
						inputMode="decimal"
						onChange={(event) => setMin(event.target.value)}
						placeholder={labels.minPlaceholder}
						type="text"
						value={min}
					/>
				</div>
			</div>
			<div className="flex flex-col gap-1">
				<label className="font-medium text-[13px] text-foreground" htmlFor={maxId}>
					{labels.maxLabel}
				</label>
				<div className="flex h-12 items-center rounded-inputs bg-primary/[0.05] ring-1 ring-sand-wash transition-colors focus-within:ring-1 focus-within:ring-ring">
					<span
						aria-hidden="true"
						className="ps-3 font-mono text-muted-foreground text-sm"
					>
						{currencySymbol}
					</span>
					<input
						className="h-full w-full bg-transparent px-2 font-mono text-foreground text-sm tabular-nums outline-none placeholder:text-base-500"
						id={maxId}
						inputMode="decimal"
						onChange={(event) => setMax(event.target.value)}
						placeholder={labels.maxPlaceholder}
						type="text"
						value={max}
					/>
				</div>
			</div>
			<div className="flex items-center justify-between gap-2">
				{onClear ? (
					<button
						className="cursor-pointer font-medium text-[13px] text-muted-foreground underline underline-offset-4 hover:text-foreground"
						onClick={reset}
						type="button"
					>
						{labels.clear}
					</button>
				) : (
					<span />
				)}
				<button
					className="inline-flex h-9 cursor-pointer items-center rounded-full bg-primary px-4 font-medium text-[13px] text-primary-foreground transition-colors hover:bg-accent-700"
					onClick={() =>
						onApply({ min: min.trim() || undefined, max: max.trim() || undefined })
					}
					type="button"
				>
					{labels.apply}
				</button>
			</div>
		</div>
	);
}
