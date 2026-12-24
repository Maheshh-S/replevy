import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "../../lib/cn";

function Input({ className, type, ...props }: InputPrimitive.Props) {
	return (
		<InputPrimitive
			className={cn(
				"h-12 w-full min-w-0 rounded-inputs bg-primary/[0.05] px-4 py-2 font-medium text-foreground text-sm outline-none transition-colors",
				"file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm",
				"placeholder:text-ash-grey",
				"disabled:cursor-not-allowed disabled:select-none disabled:opacity-50",
				"aria-invalid:ring-1 aria-invalid:ring-destructive",
				"focus-visible:bg-primary/[0.08] focus-visible:ring-1 focus-visible:ring-primary/40",
				className,
			)}
			data-slot="input"
			type={type}
			{...props}
		/>
	);
}

export { Input };
