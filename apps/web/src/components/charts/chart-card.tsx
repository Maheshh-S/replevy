import type * as React from "react";
import { cn } from "@/lib/utils";

export type ChartCardProps = React.ComponentProps<"section"> & {
	/** Card title (Inter 500 15px). */
	title: string;
	/** Meta slot on the title row — caption or delta badge (mono 13px). */
	meta?: React.ReactNode;
	/** Legend dots row: small dot + label pairs. */
	legend?: ReadonlyArray<{ label: string; dotClassName?: string }>;
};

/**
 * ChartCard — the pattern-1 chart anatomy (Prompt 9, borrowed from the 21st
 * ReUI line charts): Paper card, hairline elevation, title row with a meta
 * slot, optional legend dots, one entrance (200ms fade + rise; the global
 * reduced-motion handler collapses it).
 */
export function ChartCard({
	title,
	meta,
	legend,
	children,
	className,
	...props
}: ChartCardProps) {
	return (
		<section
			className={cn(
				"fade-in slide-in-from-bottom-1 flex animate-in flex-col gap-4 rounded-xl border bg-card p-5 duration-200",
				className,
			)}
			data-slot="chart-card"
			{...props}
		>
			<div className="flex flex-wrap items-start justify-between gap-3">
				<h3 className="font-medium text-[15px] text-foreground">{title}</h3>
				{meta ? (
					<span className="font-mono text-[13px] text-muted-foreground tabular-nums">
						{meta}
					</span>
				) : null}
			</div>
			{legend?.length ? (
				<div className="flex flex-wrap items-center gap-4">
					{legend.map((item) => (
						<span
							className="flex items-center gap-1.5 text-[13px] text-muted-foreground"
							key={item.label}
						>
							<span
								aria-hidden="true"
								className={cn("size-2 rounded-full bg-primary", item.dotClassName)}
							/>
							{item.label}
						</span>
					))}
				</div>
			) : null}
			{children}
		</section>
	);
}
