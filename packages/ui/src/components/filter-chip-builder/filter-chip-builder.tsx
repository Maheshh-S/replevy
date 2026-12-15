"use client";

import { XIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/cn";

export type FilterFieldOption = { key: string; label: string };

export type ActiveFilterChip = {
	/** Stable id used to remove the chip. */
	id: string;
	/** Pre-composed chip text, e.g. "Status is Pending" (translated by caller). */
	label: string;
};

export type FilterChipBuilderLabels = {
	addFilter: string;
	clear: string;
	/** Screen-reader-only announcement for a chip's remove button. */
	removeAnnouncement: string;
	filters: string;
};

export type FilterChipBuilderProps = React.ComponentProps<"div"> & {
	fields: ReadonlyArray<FilterFieldOption>;
	active: ReadonlyArray<ActiveFilterChip>;
	onRemove: (id: string) => void;
	onAdd: (fieldKey: string) => void;
	onClearAll?: () => void;
	labels: FilterChipBuilderLabels;
};

/**
 * FilterChipBuilder — pattern 2: a horizontal strip of active filter chips
 * (surface-2 pills, hairline border) plus an "Add filter" popover and a
 * clear-all text action. AND-only by lock: every chip is an independent
 * constraint. Chip labels are pre-composed by the caller so this package
 * stays translation-free.
 */
export function FilterChipBuilder({
	fields,
	active,
	onRemove,
	onAdd,
	onClearAll,
	labels,
	className,
	...props
}: FilterChipBuilderProps) {
	const [open, setOpen] = useState(false);

	return (
		<div
			className={cn("flex flex-wrap items-center gap-2", className)}
			data-slot="filter-chip-builder"
			{...props}
		>
			<span className="sr-only">{labels.filters}</span>
			{active.map((chip) => (
				<span
					className="inline-flex h-7 items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3 font-medium text-[13px] text-foreground"
					data-slot="filter-chip"
					key={chip.id}
				>
					{chip.label}
					<button
						aria-label={`${labels.removeAnnouncement}: ${chip.label}`}
						className="flex size-4 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground"
						onClick={() => onRemove(chip.id)}
						type="button"
					>
						<XIcon aria-hidden="true" className="size-3" />
					</button>
				</span>
			))}
			<div className="relative">
				<button
					aria-expanded={open}
					className="inline-flex h-7 items-center gap-1 rounded-full border border-border bg-background px-3 font-medium text-[13px] text-foreground transition-colors hover:bg-surface-hover"
					onClick={() => setOpen((v) => !v)}
					type="button"
				>
					{labels.addFilter}
				</button>
				{open ? (
					<div
						aria-label={labels.addFilter}
						className="absolute start-0 top-full z-30 mt-1 flex w-48 flex-col rounded-md bg-card p-1 ring-1 ring-border"
						role="listbox"
					>
						{fields.map((field) => (
							<button
								aria-selected={false}
								className="cursor-pointer rounded-sm px-2 py-1.5 text-start text-[13px] text-foreground transition-colors hover:bg-surface-hover"
								key={field.key}
								onClick={() => {
									onAdd(field.key);
									setOpen(false);
								}}
								role="option"
								type="button"
							>
								{field.label}
							</button>
						))}
					</div>
				) : null}
			</div>
			{active.length > 0 && onClearAll ? (
				<button
					className="cursor-pointer font-medium text-[13px] text-foreground underline underline-offset-4 hover:text-muted-foreground"
					onClick={onClearAll}
					type="button"
				>
					{labels.clear}
				</button>
			) : null}
		</div>
	);
}
