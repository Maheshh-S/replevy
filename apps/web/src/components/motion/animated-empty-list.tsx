"use client";

import { AnimatePresence, motion } from "motion/react";
import type { ReactNode } from "react";

interface AnimatedEmptyListProps<T> {
	items: T[];
	getKey: (item: T) => string;
	renderItem: (item: T, index: number) => ReactNode;
	emptyState: ReactNode;
	className?: string;
}

/**
 * Animates item additions/removals and smoothly transitions to the empty
 * state when the last item disappears.
 */
export function AnimatedEmptyList<T>({
	items,
	getKey,
	renderItem,
	emptyState,
	className,
}: AnimatedEmptyListProps<T>) {
	return (
		<AnimatePresence mode="popLayout">
			{items.length === 0 ? (
				<motion.div
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0.98 }}
					initial={{ opacity: 0, scale: 0.97 }}
					key="empty-state"
					transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
				>
					{emptyState}
				</motion.div>
			) : (
				<div className={className} key="list-items">
					<AnimatePresence initial={false} mode="popLayout">
						{items.map((item, idx) => (
							<motion.div
								animate={{ opacity: 1, y: 0 }}
								exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.16 } }}
								initial={{ opacity: 0, y: 6 }}
								key={getKey(item)}
								layout
								transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
							>
								{renderItem(item, idx)}
							</motion.div>
						))}
					</AnimatePresence>
				</div>
			)}
		</AnimatePresence>
	);
}
