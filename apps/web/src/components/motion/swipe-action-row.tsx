"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SwipeActionRowProps {
	children: ReactNode;
	actionLabel: string;
	actionIcon?: ReactNode;
	onAction: () => void;
	className?: string;
	actionTone?: "danger" | "primary";
}

const ACTION_WIDTH = 96;

/**
 * Progressively reveals a trailing swipe action proportional to horizontal
 * drag distance rather than popping in all at once.
 */
export function SwipeActionRow({
	children,
	actionLabel,
	actionIcon,
	onAction,
	className,
	actionTone = "danger",
}: SwipeActionRowProps) {
	const x = useMotionValue(0);
	const actionOpacity = useTransform(x, [-ACTION_WIDTH, -18, 0], [1, 0.25, 0]);
	const actionScale = useTransform(x, [-ACTION_WIDTH, -24, 0], [1, 0.86, 0.75]);

	function handleDragEnd(
		_: unknown,
		info: { offset: { x: number }; velocity: { x: number } },
	) {
		if (info.offset.x < -ACTION_WIDTH * 0.65 || info.velocity.x < -380) {
			void animate(x, -ACTION_WIDTH, {
				type: "spring",
				stiffness: 360,
				damping: 30,
			});
		} else {
			void animate(x, 0, {
				type: "spring",
				stiffness: 360,
				damping: 30,
			});
		}
	}

	return (
		<div className={cn("relative overflow-hidden rounded-[16px]", className)}>
			<motion.div
				className="absolute inset-y-0 right-0 flex items-center justify-end pr-2"
				style={{ opacity: actionOpacity, scale: actionScale, width: ACTION_WIDTH }}
			>
				<button
					className={cn(
						"flex h-9 w-full items-center justify-center gap-1.5 rounded-[12px] px-3 font-medium text-white text-xs tracking-[0.02em]",
						actionTone === "danger" ? "bg-coral-red" : "bg-signal-orange",
					)}
					onClick={() => {
						void animate(x, 0, { duration: 0.15 });
						onAction();
					}}
					type="button"
				>
					{actionIcon}
					<span>{actionLabel}</span>
				</button>
			</motion.div>

			<motion.div
				className="relative z-10 cursor-grab touch-pan-y active:cursor-grabbing"
				drag="x"
				dragConstraints={{ left: -ACTION_WIDTH, right: 0 }}
				dragElastic={0.12}
				onDragEnd={handleDragEnd}
				style={{ x }}
			>
				{children}
			</motion.div>
		</div>
	);
}
