import { cn } from "@/lib/utils";

function OnboardingTitle({ className, ...props }: React.ComponentProps<"h1">) {
	return (
		<h1
			className={cn(
				"font-medium text-[22px] text-foreground leading-tight",
				className,
			)}
			data-slot="onboarding-title"
			{...props}
		/>
	);
}

function OnboardingDesc({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"text-[15px] text-muted-foreground leading-relaxed **:data-highlight:font-medium **:data-highlight:text-foreground",
				className,
			)}
			data-slot="component"
			{...props}
		/>
	);
}

export { OnboardingDesc, OnboardingTitle };
