"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

interface ElasticScrollProps {
	children: ReactNode;
	className?: string;
	maxOverscroll?: number;
}

/**
 * Adds gentle rubber-band resistance at the top/bottom bounds of a scrollable
 * list and springs back smoothly when released.
 */
export function ElasticScroll({
	children,
	className,
	maxOverscroll = 28,
}: ElasticScrollProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const y = useMotionValue(0);
	const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

	function scheduleSpringBack() {
		if (resetTimer.current) clearTimeout(resetTimer.current);
		resetTimer.current = setTimeout(() => {
			void animate(y, 0, {
				type: "spring",
				stiffness: 320,
				damping: 26,
			});
		}, 90);
	}

	function handleWheel(e: React.WheelEvent<HTMLDivElement>) {
		const el = containerRef.current;
		if (!el) return;

		const atTop = el.scrollTop <= 0 && e.deltaY < 0;
		const atBottom =
			el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && e.deltaY > 0;

		if (atTop || atBottom) {
			const current = y.get();
			const damped = current - e.deltaY * 0.22;
			const clamped = Math.max(-maxOverscroll, Math.min(maxOverscroll, damped));
			y.set(clamped);
			scheduleSpringBack();
		} else if (y.get() !== 0) {
			y.set(0);
		}
	}

	return (
		<div
			className={cn("overflow-y-auto overscroll-contain", className)}
			onWheel={handleWheel}
			ref={containerRef}
		>
			<motion.div style={{ y }}>{children}</motion.div>
		</div>
	);
}
