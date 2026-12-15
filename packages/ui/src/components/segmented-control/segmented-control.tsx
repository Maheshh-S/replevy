"use client";

import { useId } from "react";
import { cn } from "../../lib/cn";

export type SegmentedControlOption<T extends string> = {
	value: T;
	label: string;
};

export type SegmentedControlProps<T extends string> = Omit<
	React.ComponentProps<"div">,
	"aria-label"
> & {
	options: ReadonlyArray<SegmentedControlOption<T>>;
	value: T;
	onValueChange: (value: T) => void;
	/** Accessible name for the group — required (DESIGN.md §10 rule 1). */
	"aria-label": string;
};

/**
 * Connected segmented toggle for filters and view switches (replaces the
 * banned uppercase button rows). Sentence case; hover = surface-hover;
 * active = Ink text on surface-2 with a 2px Ink start-rule that mirrors to
 * the end side in RTL automatically via logical properties.
 */
function SegmentedControl<T extends string>({
	options,
	value,
	onValueChange,
	className,
	...props
}: SegmentedControlProps<T>) {
	const name = useId();

	return (
		<div
			className={cn(
				"inline-flex h-9 items-stretch overflow-hidden rounded-full border border-border bg-secondary p-1",
				className,
			)}
			data-slot="segmented-control"
			role="radiogroup"
			{...props}
		>
			{options.map((option) => {
				const active = option.value === value;
				return (
					<label
						className={cn(
							"relative cursor-pointer rounded-full px-3 font-medium text-[13px] transition-colors",
							active
								? "bg-surface-2 text-foreground shadow-[inset_2px_0_0_0_var(--primary)] rtl:shadow-[-2px_0_0_0_var(--primary)]"
								: "text-muted-foreground hover:bg-surface-hover hover:text-foreground",
						)}
						data-active={active ? "" : undefined}
						data-slot="segmented-option"
						key={option.value}
					>
						<input
							checked={active}
							className="sr-only"
							name={name}
							onChange={() => onValueChange(option.value)}
							type="radio"
							value={option.value}
						/>
						{option.label}
					</label>
				);
			})}
		</div>
	);
}

export { SegmentedControl };
