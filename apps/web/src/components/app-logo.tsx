import { cn } from "@/lib/utils";

export function AppLogo({
	height = 28,
	width = 28,
	className,
	...props
}: React.ComponentProps<"svg">) {
	return (
		<svg
			aria-label="Replevy"
			className={cn("shrink-0", className)}
			fill="none"
			height={height}
			viewBox="0 0 32 32"
			width={width}
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<title>Replevy</title>
			<path d="M4 5H14L20 11H10V21L4 15V5Z" fill="#360802" />
			<path d="M28 27H18L12 21H22V11L28 17V27Z" fill="#F73B20" />
		</svg>
	);
}
