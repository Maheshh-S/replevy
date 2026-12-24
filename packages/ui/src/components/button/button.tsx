"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import { cn } from "../../lib/cn";

const buttonVariants = cva(
	[
		"inline-flex shrink-0 items-center justify-center",
		"rounded-buttons font-medium text-sm leading-none tracking-[0.03em]",
		"cursor-pointer transition-colors",
		"select-none disabled:pointer-events-none disabled:opacity-50 data-disabled:opacity-50",
		"outline-transparent focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2",
		"[&_svg]:shrink-0",
	],
	{
		variants: {
			variant: {
				// Jeton Primary Pill Button: Signal Orange #f73b20, 12px radius
				default: [
					"bg-primary text-primary-foreground",
					"border border-primary",
					"hover:border-brand-orange-tint hover:bg-brand-orange-tint",
				],
				outline: [
					"border border-sand-wash bg-background",
					"text-foreground [&_svg:not([class*='text-'])]:text-muted-foreground",
					"hover:bg-surface-hover",
				],
				ghost: [
					"rounded-links text-foreground [&_svg:not([class*='text-'])]:text-primary",
					"hover:bg-surface-hover",
				],
				link: ["rounded-links text-primary underline-offset-4 hover:underline"],
				destructive: [
					"border border-coral-red/30 bg-background",
					"text-coral-red [&_svg:not([class*='text-'])]:text-coral-red",
					"hover:border-coral-red/50 hover:bg-coral-red/5",
					"focus-visible:outline-coral-red",
				],
			},
			size: {
				xs: "h-7 gap-2 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
				default:
					"h-10 gap-2 px-4 py-2 has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5 [&_svg:not([class*='size-'])]:size-4",
				sm: "h-8 gap-2 px-3 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
				lg: "h-11 gap-2 px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4 [&_svg:not([class*='size-'])]:size-4",
				// Jeton nav/hero pill button: 84px radius
				hero:
					"h-auto gap-2 rounded-nav px-7 py-4 text-base has-data-[icon=inline-end]:pr-6 has-data-[icon=inline-start]:pl-6 [&_svg:not([class*='size-'])]:size-5",
				"icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
				icon: "size-10 [&_svg:not([class*='size-'])]:size-4",
				"icon-sm": "size-8 [&_svg:not([class*='size-'])]:size-3.5",
				"icon-lg": "size-11 [&_svg:not([class*='size-'])]:size-5",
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
