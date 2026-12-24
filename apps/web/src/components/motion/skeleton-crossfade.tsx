"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

interface SkeletonCrossfadeProps {
	isLoading: boolean;
	skeleton: ReactNode;
	children: ReactNode;
	className?: string;
}

/**
 * Smoothly crossfades skeleton placeholders into real content instead of
 * flashing them away abruptly.
 */
export function SkeletonCrossfade({
	isLoading,
	skeleton,
	children,
	className,
}: SkeletonCrossfadeProps) {
	return (
		<AnimatePresence mode="wait">
			{isLoading ? (
				<motion.div
					animate={{ opacity: 1 }}
					className={className}
					exit={{ opacity: 0, transition: { duration: 0.14 } }}
					initial={{ opacity: 1 }}
					key="skeleton"
				>
					{skeleton}
				</motion.div>
			) : (
				<motion.div
					animate={{ opacity: 1, y: 0 }}
					className={className}
					initial={{ opacity: 0, y: 4 }}
					key="content"
					transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
				>
					{children}
				</motion.div>
			)}
		</AnimatePresence>
	);
}
