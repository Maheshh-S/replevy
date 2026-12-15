import { cn } from "../../lib/cn";

export type CurrencyAmountProps = React.ComponentProps<"span"> & {
	/**
	 * Pre-formatted money string (e.g. from `formatMoney`). Formatting stays
	 * app-side on purpose: the library never owns currency rules.
	 */
	formatted: string;
	/**
	 * FX sub-line shown under the amount, e.g. "US$49.00 · @ ₹84.50".
	 * Rendered in the same mono voice, one step smaller, muted.
	 */
	note?: string;
	/** `deduction` renders the amount in Madder (expense deductions). */
	tone?: "default" | "deduction";
	/** `lg` for document-header totals; `md` is the table default. */
	size?: "sm" | "md" | "lg";
};

const sizeClasses = {
	sm: "text-[13px]",
	md: "text-sm",
	lg: "text-2xl",
} as const;

/**
 * Money in the Geist Mono data voice: tabular figures, right-aligned by the
 * caller's layout, embedded LTR inside RTL text, explicit minus sign for
 * deductions. DESIGN.md §7.
 */
function CurrencyAmount({
	formatted,
	note,
	tone = "default",
	size = "md",
	className,
	...props
}: CurrencyAmountProps) {
	return (
		<bdi
			className={cn("inline-flex flex-col items-end", className)}
			dir="ltr"
			{...props}
		>
			<span
				className={cn(
					"font-mono tabular-nums leading-none",
					sizeClasses[size],
					tone === "deduction" && "text-destructive",
				)}
				data-slot="currency-amount"
			>
				{formatted}
			</span>
			{note ? (
				<span className="font-mono text-[11px] text-muted-foreground tabular-nums leading-4">
					{note}
				</span>
			) : null}
		</bdi>
	);
}

export { CurrencyAmount };
