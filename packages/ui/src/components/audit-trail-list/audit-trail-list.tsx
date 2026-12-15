import { cn } from "../../lib/cn";

export type AuditTrailEntry = {
	/** Stable key for the row. */
	id: string;
	/** Who performed the action (display name). */
	actor: string;
	/** What they did — already customer-phrased by the caller. */
	action: string;
	/** Pre-formatted timestamp; formatting stays app-side. */
	at: string;
	/** Optional report/reference number, rendered in the mono voice. */
	ref?: string;
};

export type AuditTrailListProps = React.ComponentProps<"ol"> & {
	entries: AuditTrailEntry[];
	/** Caption shown when there is nothing to show yet. */
	emptyLabel?: string;
};

/**
 * The audit trail is a designed surface (DESIGN.md §8): every entry reads
 * `actor · action · timestamp` in the Geist Mono record voice, hairline
 * separated, most recent first (the caller orders). An action without an
 * entry here is a defect, not a styling question.
 */
function AuditTrailList({
	entries,
	emptyLabel = "No activity yet",
	className,
	...props
}: AuditTrailListProps) {
	if (entries.length === 0) {
		const { ...rest } = props;
		return (
			<p
				className={cn("text-[13px] text-muted-foreground", className)}
				data-slot="audit-trail-empty"
				{...(rest as React.ComponentProps<"p">)}
			>
				{emptyLabel}
			</p>
		);
	}

	return (
		<ol
			className={cn("flex flex-col", className)}
			data-slot="audit-trail-list"
			{...props}
		>
			{entries.map((entry, index) => (
				<li
					className={cn(
						"flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 py-2 font-mono text-xs leading-5",
						index > 0 && "border-border border-t",
					)}
					data-slot="audit-trail-entry"
					key={entry.id}
				>
					<span className="font-medium text-foreground">{entry.actor}</span>
					<span className="text-muted-foreground">{entry.action}</span>
					{entry.ref ? (
						<span className="text-muted-foreground">#{entry.ref}</span>
					) : null}
					<span className="ms-auto text-muted-foreground tabular-nums">
						<bdi dir="ltr">{entry.at}</bdi>
					</span>
				</li>
			))}
		</ol>
	);
}

export { AuditTrailList };
