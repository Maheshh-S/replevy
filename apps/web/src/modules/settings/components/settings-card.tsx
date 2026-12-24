import { cn } from "@/lib/utils";

function SettingsCard({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			className={cn("rounded-2xl bg-surface-2 p-1", className)}
			data-slot="settings-card"
			{...props}
		/>
	);
}

function SettingsCardLabel({
	className,
	...props
}: React.ComponentProps<"span">) {
	return (
		<span
			className={cn(
				"block px-4 pt-3 pb-2 font-mono text-[10px] text-muted-foreground uppercase leading-none tracking-[0.08em]",
				className,
			)}
			data-slot="settings-card-label"
			{...props}
		/>
	);
}

function SettingsCardContent({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			className={cn(
				"rounded-[calc(1rem-4px)] border border-border bg-card shadow-[rgba(0,0,0,0.05)_0_0_0_1px_inset]",
				"**:data-[slot=field]:grid **:data-[slot=field]:gap-8 **:data-[slot=field]:px-4 **:data-[slot=field]:py-6 **:data-[slot=field]:md:grid-cols-2",
				className,
			)}
			data-slot="settings-card-content"
			{...props}
		/>
	);
}

export { SettingsCard, SettingsCardContent, SettingsCardLabel };
