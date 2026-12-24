"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";

interface HeroPreloaderProps {
	onComplete?: () => void;
}

/**
 * Brief (~750ms) initial curtain preloader so the full-screen hero does not
 * pop in cold. Automatically skipped when prefers-reduced-motion is enabled.
 */
export function HeroPreloader({ onComplete }: HeroPreloaderProps) {
	const [visible, setVisible] = useState(true);

	useEffect(() => {
		const reduced = window.matchMedia?.(
			"(prefers-reduced-motion: reduce)",
		).matches;
		if (reduced) {
			setVisible(false);
			onComplete?.();
			return;
		}

		const timer = setTimeout(() => {
			setVisible(false);
			onComplete?.();
		}, 750);

		return () => clearTimeout(timer);
	}, [onComplete]);

	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					aria-hidden="true"
					className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink-roast text-white"
					exit={{
						y: "-100%",
						transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
					}}
					initial={{ y: 0 }}
				>
					<motion.div
						animate={{ opacity: 1, scale: 1 }}
						initial={{ opacity: 0, scale: 0.94 }}
						transition={{ duration: 0.3 }}
					>
						<BrandLogo tone="light" />
					</motion.div>
					<div className="mt-6 h-[2px] w-36 overflow-hidden rounded-full bg-white/15">
						<motion.div
							animate={{ scaleX: 1 }}
							className="h-full w-full origin-left bg-signal-orange"
							initial={{ scaleX: 0 }}
							transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
						/>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
