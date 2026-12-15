"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import { cn } from "../../lib/cn";

const buttonVariants = cva(
	[
		"inline-flex shrink-0 items-center justify-center",
		"rounded-full font-medium text-sm leading-none",
		"cursor-pointer transition-colors",
		"select-none disabled:pointer-events-none disabled:opacity-60 data-disabled:opacity-60",
		"outline-transparent focus-visible:outline-2 focus-visible:outline-accent-500 focus-visible:outline-offset-2",
		"[&_svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				// DESIGN.md: the Ink pill is the ONLY filled action color.
				default: [
					"bg-primary text-primary-foreground",
					"border border-primary",
					"hover:border-accent-700 hover:bg-accent-700",
				],
				outline: [
					"border border-border bg-background",
					"text-foreground [&_svg:not([class*='text-'])]:text-muted-foreground",
					"hover:bg-surface-hover",
				],
				ghost: [
					"text-foreground [&_svg:not([class*='text-'])]:text-muted-foreground",
					"hover:bg-surface-hover",
				],
				// Destructive is outline + Madder text — never a filled danger color.
				destructive: [
					"border border-border bg-background",
					"text-foreground [&_svg:not([class*='text-'])]:text-destructive",
					"hover:border-destructive/40 hover:bg-destructive/5 hover:text-destructive",
					"focus-visible:outline-destructive",
				],
			},
			size: {
				xs: "h-6 gap-2 px-1.5 has-data-[icon=inline-end]:pr-1 has-data-[icon=inline-start]:pl-1 [&_svg:not([class*='size-'])]:size-3",
				default:
					"h-8 gap-2 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3.5",
				sm: "h-7 gap-2 px-2 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
				lg: "h-9 gap-2 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-4",
				"icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
				icon: "size-8 [&_svg:not([class*='size-'])]:size-3.5",
				"icon-sm": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
				"icon-lg": "size-9 [&_svg:not([class*='size-'])]:size-4",
			},
		},
		defaultVariants: {
			variant: "default",
			size: "default",
		},
	},
);

function Button({
	className,
	variant = "default",
	size = "default",
	disableAnimation,
	...props
}: ButtonPrimitive.Props &
	VariantProps<typeof buttonVariants> & {
		disableAnimation?: boolean;
	}) {
	return (
		<ButtonPrimitive
			className={cn(buttonVariants({ variant, size, className }))}
			data-slot="button"
			render={
				<motion.button
					transition={{ duration: 0.1, ease: "easeOut" }}
					whileTap={{
						...(disableAnimation
							? { scale: 1 }
							: {
									scale: 0.97,
								}),
					}}
				/>
			}
			{...props}
		/>
	);
}

export { Button, buttonVariants };
