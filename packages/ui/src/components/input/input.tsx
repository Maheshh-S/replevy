import { Input as InputPrimitive } from "@base-ui/react/input";

import { cn } from "../../lib/cn";

function Input({ className, type, ...props }: InputPrimitive.Props) {
	return (
		<InputPrimitive
			className={cn(
				"h-12 w-full min-w-0 rounded-md bg-muted px-3 py-1 font-medium text-foreground text-sm outline-none outline-transparent ring-1 ring-border transition-colors",
				"file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm",
				"placeholder:text-base-500",
				"disabled:cursor-not-allowed disabled:select-none disabled:opacity-50",
				"aria-invalid:outline-2 aria-invalid:outline-destructive aria-invalid:outline-solid aria-invalid:outline-offset-3",
				"focus-visible:outline-1 focus-visible:outline-ring focus-visible:outline-solid focus-visible:ring-2 focus-visible:ring-ring",
				className,
			)}
			data-slot="input"
			type={type}
			{...props}
		/>
	);
}

export { Input };
