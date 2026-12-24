"use client";

import { CheckCircle2Icon, CircleIcon } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface FieldRule {
	id: string;
	label: string;
	met: boolean;
}

interface LiveFieldFeedbackProps {
	rules: FieldRule[];
	visible?: boolean;
	className?: string;
}

/**
 * Displays live validation requirements animating cleanly as the user types,
 * rather than waiting until form submission.
 */
export function LiveFieldFeedback({
	rules,
	visible = true,
	className,
}: LiveFieldFeedbackProps) {
	if (!visible || rules.length === 0) return null;

	return (
		<ul
			aria-live="polite"
			className={cn("mt-2 flex flex-wrap gap-x-4 gap-y-1.5", className)}
		>
			{rules.map((rule) => (
				<motion.li
					animate={{ opacity: 1 }}
					className={cn(
						"inline-flex items-center gap-1.5 text-xs transition-colors",
						rule.met ? "font-medium text-emerald-green" : "text-muted-foreground",
					)}
					initial={{ opacity: 0.7 }}
					key={rule.id}
				>
					<motion.span
						animate={rule.met ? { scale: [1, 1.25, 1] } : { scale: 1 }}
						transition={{ duration: 0.22 }}
					>
						{rule.met ? (
							<CheckCircle2Icon className="size-3.5 text-emerald-green" />
						) : (
							<CircleIcon className="size-3.5 text-ash-grey" />
						)}
					</motion.span>
					<span>{rule.label}</span>
				</motion.li>
			))}
		</ul>
	);
}
