import { cn } from "@/lib/utils";

interface BrandLogoProps {
	className?: string;
	tone?: "dark" | "light";
	showWordmark?: boolean;
}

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
					d="M18 20H34C39.5228 20 44 24.4772 44 30C44 34.4183 41.1325 38.1657 37.162 39.4892L45.5 48H36.8L29.5 40H24V48H18V20ZM24 25.5V34.5H33.5C36.2614 34.5 38.5 32.4853 38.5 30C38.5 27.5147 36.2614 25.5 33.5 25.5H24Z"
					fill={tone === "light" ? "#360802" : "#FFFFFF"}
				/>
				<circle cx="47" cy="19" fill="#F73B20" r="5" />
			</svg>
			{showWordmark && (
				<span
					className={cn(
						"font-display font-medium text-[18px] tracking-[-0.01em]",
						tone === "light" ? "text-white" : "text-ink-roast",
					)}
				>
					ReimburseX
				</span>
			)}
		</span>
	);
}
