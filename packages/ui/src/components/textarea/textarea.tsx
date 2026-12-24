import type * as React from "react";
import { cn } from "../../lib/cn";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			className={cn(
				"field-sizing-content flex min-h-20 w-full rounded-inputs bg-primary/[0.05] px-4 py-3 font-medium text-foreground text-sm outline-none transition-colors placeholder:text-ash-grey",
				"disabled:cursor-not-allowed disabled:select-none disabled:opacity-50",
				"focus-visible:bg-primary/[0.08] focus-visible:ring-1 focus-visible:ring-primary/40",
				"aria-invalid:ring-1 aria-invalid:ring-destructive",
				className,
			)}
			data-slot="textarea"
			{...props}
		/>
	);
}

export { Textarea };
