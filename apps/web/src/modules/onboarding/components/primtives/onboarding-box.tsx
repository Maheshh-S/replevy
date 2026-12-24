import { cn } from "@/lib/utils";

function OnboardingBox({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("w-full max-w-[480px] space-y-8", className)}
			data-slot="onboarding-box"
			{...props}
		/>
	);
}

function OnboardingBoxHeader({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("space-y-2", className)}
			data-slot="onboarding-box-header"
			{...props}
		/>
	);
}

export { OnboardingBox, OnboardingBoxHeader };
