import { cn } from "@/lib/utils";

interface BrandLogoProps {
	className?: string;
	tone?: "dark" | "light";
	showWordmark?: boolean;
}

/**
 * Bespoke Replevy emblem: architectural Ink Roast vessel housing a geometric
 * ledger 'R' whose forward settlement leg breaks out in Signal Orange (#F73B20).
 */
export function BrandLogo({
	className,
	tone = "dark",
	showWordmark = true,
}: BrandLogoProps) {
	return (
		<span className={cn("inline-flex items-center gap-2.5", className)}>
			<svg
				aria-hidden="true"
				className="size-6 shrink-0"
				fill="none"
				viewBox="0 0 64 64"
			>
				<rect
					fill={tone === "light" ? "#FFFFFF" : "#360802"}
					height="64"
					rx="16"
					width="64"
				/>
				<path
					d="M18 16H34.5C41.9558 16 48 21.5964 48 28.5C48 35.4036 41.9558 41 34.5 41H24.5V48H18V16ZM24.5 22V35H34C38.1421 35 41.5 32.0899 41.5 28.5C41.5 24.9101 38.1421 22 34 22H24.5Z"
					fill={tone === "light" ? "#360802" : "#FFFFFF"}
				/>
				<path d="M31 35L47.5 48H38.5L26 38L31 35Z" fill="#F73B20" />
			</svg>
			{showWordmark && (
				<span
					className={cn(
						"font-display font-medium text-[19px] tracking-[-0.02em]",
						tone === "light" ? "text-white" : "text-ink-roast",
					)}
				>
					Replevy
				</span>
			)}
		</span>
	);
}
