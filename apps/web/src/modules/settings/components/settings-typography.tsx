import type React from "react";
import { cn } from "@/lib/utils";

function SettingsTitle({ className, ...props }: React.ComponentProps<"h1">) {
	return (
		<h1
			className={cn(
				"font-medium text-[28px] text-foreground leading-tight",
				className,
			)}
			data-slot={"settings-title"}
			{...props}
		/>
	);
}

function SettingsSubtitle({ className, ...props }: React.ComponentProps<"p">) {
	return (
		<p
			className={cn(
				"text-[15px] text-muted-foreground leading-relaxed",
				className,
			)}
			data-slot={"settings-subtitle"}
			{...props}
		/>
	);
}

export { SettingsSubtitle, SettingsTitle };
