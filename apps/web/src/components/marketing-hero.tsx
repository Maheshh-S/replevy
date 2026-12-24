"use client";

import { buttonVariants } from "@reimbursex/ui";
import { ArrowRightIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HeroPreloader } from "@/components/hero-preloader";
import { cn } from "@/lib/utils";

const HERO_MEDIA = [
	{
		id: "marble",
		label: "01",
		src: "/images/hero-marble.jpg",
		alt: "Warm marble architectural ribbons with signal orange arc",
		tone: "light" as const,
	},
	{
		id: "obsidian",
		label: "02",
		src: "/images/hero-obsidian.jpg",
		alt: "Dark smoked-glass monoliths with signal orange rim lighting",
		tone: "dark" as const,
	},
];

export function MarketingHero() {
	const [preloaderDone, setPreloaderDone] = useState(false);
	const [mediaIndex, setMediaIndex] = useState(0);

	const activeMedia = HERO_MEDIA[mediaIndex] ?? HERO_MEDIA[0];
	const isDark = activeMedia?.tone === "dark";

	return (
		<>
			<HeroPreloader onComplete={() => setPreloaderDone(true)} />

			<section
				className={cn(
					"relative flex min-h-[calc(100svh-4rem)] w-full flex-col justify-between overflow-hidden transition-colors duration-500",
					isDark ? "bg-ink-roast text-white" : "bg-white text-ink-roast",
				)}
			>
				{/* Full-screen background visual with smooth crossfade */}
				<AnimatePresence mode="wait">
					{activeMedia && (
						<motion.div
							animate={{ opacity: 1, scale: 1 }}
							className="pointer-events-none absolute inset-0"
							exit={{ opacity: 0 }}
							initial={{ opacity: 0, scale: 1.03 }}
							key={activeMedia.id}
							transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
						>
							<Image
								alt={activeMedia.alt}
								className="object-cover object-center"
								fill
								priority
								sizes="100vw"
								src={activeMedia.src}
							/>
							<div
								aria-hidden="true"
								className={cn(
									"absolute inset-0",
									isDark
										? "bg-gradient-to-t from-ink-roast/85 via-ink-roast/30 to-ink-roast/45"
										: "bg-gradient-to-r from-white/80 via-white/40 to-transparent",
								)}
							/>
						</motion.div>
					)}
				</AnimatePresence>

				{/* Spread full-screen layout: Headline top-left, Description bottom-left, CTA + Media Switch bottom-right */}
				<div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-between px-6 pt-12 pb-12 sm:pt-20 sm:pb-16">
					{/* Top-Left: Massive Display Headline (1st of 4 strict font sizes) */}
					<div className="max-w-4xl">
						<div className="overflow-hidden">
							<motion.h1
								animate={preloaderDone ? { y: "0%" } : { y: "105%" }}
								className="font-display font-medium text-[clamp(3.25rem,8.5vw,6.5rem)] leading-[0.94] tracking-[-0.02em]"
								dir="ltr"
								initial={{ y: "105%" }}
								transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
							>
								Expenses filed by chat,
							</motion.h1>
						</div>
						<div className="overflow-hidden">
							<motion.span
								animate={preloaderDone ? { y: "0%" } : { y: "105%" }}
								className="block font-display font-medium text-[clamp(3.25rem,8.5vw,6.5rem)] text-signal-orange leading-[0.94] tracking-[-0.02em]"
								dir="ltr"
								initial={{ y: "105%" }}
								transition={{
									duration: 0.72,
									delay: 0.08,
									ease: [0.22, 1, 0.36, 1],
								}}
							>
								settled to the ledger.
							</motion.span>
						</div>
					</div>

					{/* Bottom Spread Row */}
					<div className="mt-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
						{/* Bottom-Left: Single clear product statement (Lead size: 20px) */}
						<div className="max-w-md overflow-hidden">
							<motion.p
								animate={
									preloaderDone ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }
								}
								className={cn(
									"text-[20px] leading-[1.4]",
									isDark ? "text-white/90" : "text-ink-roast/90",
								)}
								initial={{ y: "100%", opacity: 0 }}
								transition={{
									duration: 0.65,
									delay: 0.16,
									ease: [0.22, 1, 0.36, 1],
								}}
							>
								Submit claims from the web or Claude via 13-tool MCP, convert 30+
								currencies live, and pay via UPI QR.
							</motion.p>
						</div>

						{/* Bottom-Right: Primary CTA + Full-Screen Media Switch */}
						<motion.div
							animate={preloaderDone ? { y: 0, opacity: 1 } : { y: 16, opacity: 0 }}
							className="flex flex-wrap items-center gap-3 md:justify-end"
							initial={{ y: 16, opacity: 0 }}
							transition={{
								duration: 0.6,
								delay: 0.22,
								ease: [0.22, 1, 0.36, 1],
							}}
						>
							<Link
								className={cn(
									buttonVariants({ size: "lg" }),
									"rounded-[12px] bg-signal-orange px-6 py-3 font-medium text-[15px] text-white hover:bg-brand-orange-tint hover:text-white",
								)}
								href="/auth"
							>
								Start free workspace
								<ArrowRightIcon className="size-4" />
							</Link>

							<fieldset
								aria-label="Switch hero visual"
								className={cn(
									"inline-flex items-center rounded-[12px] border-0 p-1 backdrop-blur-md",
									isDark ? "bg-white/15" : "bg-ink-roast/10",
								)}
							>
								{HERO_MEDIA.map((item, idx) => {
									const active = idx === mediaIndex;
									return (
										<button
											className={cn(
												"rounded-[8px] px-3 py-1.5 font-mono text-[15px] transition-colors",
												active
													? "bg-white font-medium text-ink-roast shadow-sm"
													: isDark
														? "text-white/80 hover:text-white"
														: "text-ink-roast/75 hover:text-ink-roast",
											)}
											key={item.id}
											onClick={() => setMediaIndex(idx)}
											type="button"
										>
											{item.label}
										</button>
									);
								})}
							</fieldset>
						</motion.div>
					</div>
				</div>
			</section>
		</>
	);
}
