import type React from "react";
import { cn } from "@/lib/utils";

function SettingsTitle({ className, ...props }: React.ComponentProps<"h1">) {
	return (
		<h1
			className={cn("font-semibold text-foreground text-lg", className)}
			data-slot={"settings-title"}
			{...props}
		/>
	);
}

function SettingsSubtitle({ className, ...props }: React.ComponentProps<"h1">) {
	return (
		<h1
			className={cn("text-muted-foreground text-sm", className)}
			data-slot={"settings-title"}
			{...props}
		/>
	);
}

export { SettingsSubtitle, SettingsTitle };
