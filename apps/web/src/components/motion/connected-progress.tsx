"use client";

import { CheckIcon } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface ProgressStep {
	id: string;
	label: string;
}

interface ConnectedProgressProps {
	steps: ProgressStep[];
	currentIndex: number;
	className?: string;
}

/**
 * Continuous step progress indicator where each completed node animates
 * smoothly into the next along a spring-driven track.
 */
export function ConnectedProgress({
	steps,
	currentIndex,
	className,
}: ConnectedProgressProps) {
	return (
		<nav
			aria-label="Progress"
			className={cn("flex w-full items-center", className)}
		>
			{steps.map((step, index) => {
				const isCompleted = index < currentIndex;
				const isActive = index === currentIndex;
				const hasConnector = index < steps.length - 1;

				return (
					<div
						className={cn("flex items-center", hasConnector ? "flex-1" : "shrink-0")}
						key={step.id}
					>
						<div className="flex items-center gap-2">
							<motion.div
								animate={{
									scale: isActive ? 1.08 : 1,
									backgroundColor: isCompleted || isActive ? "#f73b20" : "#ffffff",
									borderColor: isCompleted || isActive ? "#f73b20" : "#e7dcdb",
								}}
								className="flex size-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]"
								transition={{ type: "spring", stiffness: 360, damping: 26 }}
							>
								{isCompleted ? (
									<motion.span
										animate={{ scale: 1, opacity: 1 }}
										initial={{ scale: 0.4, opacity: 0 }}
										transition={{ duration: 0.18 }}
									>
										<CheckIcon className="size-3.5 text-white" />
									</motion.span>
								) : (
									<span
										className={isActive ? "font-medium text-white" : "text-ash-grey"}
									>
										{index + 1}
									</span>
								)}
							</motion.div>
							{step.label ? (
								<span
									className={cn(
										"hidden text-xs tracking-[0.02em] sm:inline",
										isCompleted || isActive
											? "font-medium text-ink-roast"
											: "text-muted-foreground",
									)}
								>
									{step.label}
								</span>
							) : null}
						</div>

						{hasConnector && (
							<div className="relative mx-2.5 h-[2px] flex-1 overflow-hidden rounded-full bg-sand-wash">
								<motion.div
									animate={{ scaleX: isCompleted ? 1 : 0 }}
									className="h-full w-full origin-left bg-signal-orange"
									initial={false}
									transition={{
										type: "spring",
										stiffness: 260,
										damping: 28,
									}}
								/>
							</div>
						)}
					</div>
				);
			})}
		</nav>
	);
}
