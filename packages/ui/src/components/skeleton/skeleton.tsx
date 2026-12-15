import { cn } from "../../lib/cn";

/**
 * Static Bone block per DESIGN.md: no pulse by default (the pulse was an
 * animate-pulse slop tell and is banned on non-live elements); callers that
 * genuinely want motion opt in with their own animate class, which the
 * global prefers-reduced-motion handler collapses.
 */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("rounded-md bg-muted", className)}
			data-slot="skeleton"
			{...props}
		/>
	);
}

export { Skeleton };
