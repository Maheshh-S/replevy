"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Crisp, geometry-preserving section reveal that never introduces layout shifts,
 * skewed containers, or empty scroll voids.
 */
export function SectionReveal({
	children,
	className,
	delay = 0,
}: {
	children: ReactNode;
	className?: string;
	delay?: number;
}) {
	return (
		<motion.div
			className={cn(className)}
			initial={{ opacity: 0, y: 16 }}
			transition={{
				duration: 0.45,
				delay,
				ease: [0.22, 1, 0.36, 1],
			}}
			viewport={{ once: true, amount: 0.15 }}
			whileInView={{ opacity: 1, y: 0 }}
		>
			{children}
		</motion.div>
	);
}
