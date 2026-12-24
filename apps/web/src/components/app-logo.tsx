import { cn } from "@/lib/utils";

export function AppLogo({
	height = 32,
	width = 32,
	className,
	...props
}: React.ComponentProps<"svg">) {
	return (
		<svg
			aria-label="Replevy Logo"
			className={cn("shrink-0", className)}
			fill="none"
			height={height}
			viewBox="0 0 64 64"
			width={width}
			xmlns="http://www.w3.org/2000/svg"
			{...props}
		>
			<title>Replevy Logo</title>
			<rect fill="#360802" height="64" rx="16" width="64" />
			<path
				d="M18 16H34.5C41.9558 16 48 21.5964 48 28.5C48 35.4036 41.9558 41 34.5 41H24.5V48H18V16ZM24.5 22V35H34C38.1421 35 41.5 32.0899 41.5 28.5C41.5 24.9101 38.1421 22 34 22H24.5Z"
				fill="#FFFFFF"
			/>
			<path d="M31 35L47.5 48H38.5L26 38L31 35Z" fill="#F73B20" />
		</svg>
	);
}
