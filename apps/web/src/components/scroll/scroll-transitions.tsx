"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

const SPRING_CONFIG = { stiffness: 180, damping: 28, mass: 0.6 };

/**
 * 1. Animated Edge: scrubs a diagonal architectural clip-path edge across the
 * top seam of the incoming section so it slices cleanly out of the hero.
 */
export function AnimatedEdgeTransition({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "start 0.35"],
	});
	const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
	const skewY = useTransform(smooth, [0, 1], [3.5, 0]);
	const y = useTransform(smooth, [0, 1], [36, 0]);

	return (
		<div className={cn("relative z-20 -mt-10 sm:-mt-14", className)} ref={ref}>
			<motion.div
				className="origin-top-left bg-white will-change-transform"
				style={{ skewY, y }}
			>
				<div className="origin-top-left" style={{ transform: "none" }}>
					{children}
				</div>
			</motion.div>
		</div>
	);
}

/**
 * 2. Shared Elements Bridge: floats a live claim card across sections as the
 * user scrolls from Three Steps into Sealed Banking.
 */
export function SharedClaimBridge({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});
	const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
	const y = useTransform(smooth, [0, 0.5, 1], [40, 0, -40]);
	const rotate = useTransform(smooth, [0, 0.5, 1], [-2.5, 0, 2]);
	const scale = useTransform(smooth, [0, 0.5, 1], [0.94, 1.02, 0.96]);

	return (
		<div className={cn("relative z-20", className)} ref={ref}>
			<motion.div className="will-change-transform" style={{ y, rotate, scale }}>
				{children}
			</motion.div>
		</div>
	);
}

/**
 * 3. Expanding Panel: starts as a compact inset rounded panel and expands
 * smoothly into a full-bleed showcase as you scroll in.
 */
export function ExpandingPanelSection({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "center center"],
	});
	const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
	const scale = useTransform(smooth, [0, 1], [0.86, 1]);
	const borderRadius = useTransform(smooth, [0, 1], [32, 0]);

	return (
		<div className={cn("w-full overflow-x-clip py-8", className)} ref={ref}>
			<motion.div
				className="mx-auto w-full overflow-hidden will-change-transform"
				style={{ scale, borderRadius }}
			>
				{children}
			</motion.div>
		</div>
	);
}

/**
 * 4. Typography Zoom: sticky scroll stage where oversized display typography
 * scales up until it dissolves seamlessly into the next section.
 */
export function TypographyZoomSection({
	headline,
	subline,
	className,
}: {
	headline: string;
	subline: string;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"],
	});
	const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
	const scale = useTransform(smooth, [0, 0.75, 1], [1, 4.5, 10]);
	const opacity = useTransform(smooth, [0, 0.55, 0.88], [1, 0.85, 0]);
	const subOpacity = useTransform(smooth, [0, 0.35], [1, 0]);

	return (
		<section className={cn("relative h-[135vh] bg-white", className)} ref={ref}>
			<div className="sticky top-0 flex h-[85vh] items-center justify-center overflow-hidden px-6">
				<div className="text-center">
					<motion.div
						className="origin-center will-change-transform"
						style={{ scale, opacity }}
					>
						<p className="font-display font-medium text-[clamp(3rem,8.5vw,6.5rem)] text-ink-roast leading-[0.95] tracking-[-0.02em]">
							{headline}
						</p>
					</motion.div>
					<motion.p
						className="mx-auto mt-6 max-w-md text-[20px] text-signal-orange"
						style={{ opacity: subOpacity }}
					>
						{subline}
					</motion.p>
				</div>
			</div>
		</section>
	);
}

/**
 * 5. Pushback Effect: gently scales down and dims the section as it recedes
 * into depth while the next section glides up below it.
 */
export function PushbackSection({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start start", "end start"],
	});
	const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
	const scale = useTransform(smooth, [0, 1], [1, 0.93]);
	const opacity = useTransform(smooth, [0, 1], [1, 0.52]);

	return (
		<div className={cn("relative z-10", className)} ref={ref}>
			<motion.div className="will-change-transform" style={{ scale, opacity }}>
				{children}
			</motion.div>
		</div>
	);
}

/**
 * 6. Full-Screen Takeover: a framed interactive workspace preview scales up
 * until it fills the viewport width, leading directly into the next section.
 */
export function FullscreenTakeoverSection({
	children,
	className,
}: {
	children: ReactNode;
	className?: string;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "center center"],
	});
	const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
	const scale = useTransform(smooth, [0, 1], [0.82, 1]);
	const borderRadius = useTransform(smooth, [0, 1], [28, 0]);

	return (
		<div className={cn("w-full overflow-x-clip py-12", className)} ref={ref}>
			<motion.div
				className="mx-auto w-full overflow-hidden will-change-transform"
				style={{ scale, borderRadius }}
			>
				{children}
			</motion.div>
		</div>
	);
}

/**
 * 7. Seamless Blend: soft atmospheric gradient mist dissolving between
 * sections with zero hard border cut.
 */
export function SeamlessBlendDivider({ className }: { className?: string }) {
	const ref = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: ref,
		offset: ["start end", "end start"],
	});
	const smooth = useSpring(scrollYProgress, SPRING_CONFIG);
	const y = useTransform(smooth, [0, 1], [-24, 24]);

	return (
		<div
			aria-hidden="true"
			className={cn(
				"pointer-events-none relative h-28 w-full overflow-hidden sm:h-36",
				className,
			)}
			ref={ref}
		>
			<motion.div
				className="absolute inset-x-0 -inset-y-8 bg-gradient-to-b from-white via-linen-blush/60 to-white"
				style={{ y }}
			/>
		</div>
	);
}
