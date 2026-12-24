import { cn } from "@/lib/utils";

interface BrandLogoProps {
	className?: string;
	tone?: "dark" | "light";
	showWordmark?: boolean;
}

/**
 * Replevy "Reciprocal Ledger Fold": two 180-degree mirrored, 45-degree
 * chamfered geometric planes separated by a crisp negative-space channel.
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
				viewBox="0 0 32 32"
			>
				<path
					d="M4 5H14L20 11H10V21L4 15V5Z"
					fill={tone === "light" ? "#FFFFFF" : "#360802"}
				/>
				<path d="M28 27H18L12 21H22V11L28 17V27Z" fill="#F73B20" />
			</svg>
			{showWordmark && (
				<span
					className={cn(
						"font-display font-medium text-[19px] tracking-[-0.025em]",
						tone === "light" ? "text-white" : "text-ink-roast",
					)}
				>
					Replevy
				</span>
			)}
		</span>
	);
}
