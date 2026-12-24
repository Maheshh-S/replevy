import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/cn";

/**
 * The six report statuses (DESIGN.md §6). String union so this package stays
 * decoupled from @reimbursex/db; the values match the Prisma enum exactly.
 */
export type StatusBadgeState =
	| "DRAFT"
	| "PENDING_APPROVAL"
	| "NEEDS_REVISION"
	| "ACCEPTED"
	| "REJECTED"
	| "PAID";

/**
 * status-tint pairing rule (DESIGN.md §2.1): the pill sits on surface-2, the
 * 8px dot carries the full status color, and the label uses the status color
 * darkened to AA — never a colored badge background, never color-only.
 * PAID is the terminal exception: Ink fill with paper text, the heaviest
 * treatment in the ramp.
 */
const STATE_TOKENS: Record<
	StatusBadgeState,
	{ dot: string; label: string } | undefined
> = {
	DRAFT: { dot: "bg-status-draft", label: "text-status-draft-ink" },
	PENDING_APPROVAL: {
		dot: "bg-status-pending",
		label: "text-status-pending-ink",
	},
	NEEDS_REVISION: {
		dot: "bg-status-revision",
		label: "text-status-revision-ink",
	},
	ACCEPTED: { dot: "bg-status-accepted", label: "text-status-accepted-ink" },
	REJECTED: { dot: "bg-status-rejected", label: "text-status-rejected-ink" },
	// PAID: no dot token — the Ink fill IS the terminal mark.
	PAID: undefined,
};

const sizeClasses = {
	sm: "h-5 gap-1.5 rounded-full px-2 text-xs [&_svg]:size-3 [&>span[data-dot]]:size-2",
	md: "h-6 gap-1.5 rounded-full px-2.5 text-[13px] [&_svg]:size-3.5 [&>span[data-dot]]:size-2",
} as const;

export type StatusBadgeProps = React.ComponentProps<"span"> & {
	/** One of the six report statuses; drives dot/label/fill treatment. */
	state: StatusBadgeState;
	/** The translated status label. Required — the badge is never color-only. */
	label: string;
	/** Optional explanatory icon (lucide), rendered instead of the dot. */
	icon?: LucideIcon;
	size?: keyof typeof sizeClasses;
	/**
	 * Additive (DESIGN-DIRECTION-v2): "on-dark" renders the same dot+label
	 * pairing on a dark surface for marketing hero previews. Default keeps
	 * the light treatment byte-identical for every app screen.
	 */
	tone?: "default" | "on-dark";
};

function StatusBadge({
	state,
	label,
	icon: Icon,
	size = "md",
	tone = "default",
	className,
	...props
}: StatusBadgeProps) {
	const paid = state === "PAID";
	const tokens = STATE_TOKENS[state];
	const onDark = tone === "on-dark";

	return (
		<span
			className={cn(
				"inline-flex w-fit shrink-0 items-center justify-center whitespace-nowrap font-medium",
				sizeClasses[size],
				paid
					? onDark
						? "bg-cloud text-obsidian"
						: "bg-primary text-primary-foreground"
					: onDark
						? "bg-white/10 text-cloud"
						: "bg-surface-2",
				!paid && !onDark && tokens?.label,
				className,
			)}
			data-slot="status-badge"
			data-state={state}
			{...props}
		>
			{Icon ? (
				<Icon aria-hidden="true" className="shrink-0" />
			) : (
				<span
					aria-hidden="true"
					className={cn(
						"shrink-0 rounded-full",
						!paid && tokens?.dot,
						paid && (onDark ? "bg-ink-roast" : "bg-primary-foreground"),
					)}
					data-dot=""
				/>
			)}
			<span>{label}</span>
		</span>
	);
}

export { StatusBadge };
