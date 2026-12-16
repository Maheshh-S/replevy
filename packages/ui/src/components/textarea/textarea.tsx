import type * as React from "react";
import { cn } from "../../lib/cn";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
	return (
		<textarea
			className={cn(
				"field-sizing-content flex min-h-16 w-full rounded-inputs bg-mist px-2.5 py-2 font-medium text-foreground text-sm outline-none outline-transparent ring-1 ring-stone transition-colors placeholder:text-foreground-faint",
				"disabled:cursor-not-allowed disabled:select-none disabled:bg-mist disabled:opacity-50",
				"focus-visible:ring-1 focus-visible:ring-ring",
				"aria-invalid:ring-1 aria-invalid:ring-destructive",
				className,
			)}
			data-slot="textarea"
			{...props}
		/>
	);
}

export { Textarea };
