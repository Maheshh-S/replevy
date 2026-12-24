"use client";

import { Button, type buttonVariants } from "@reimbursex/ui";
import type { VariantProps } from "class-variance-authority";
import { motion } from "motion/react";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { fireParticleBurst } from "./particle-burst";

interface HoldToConfirmButtonProps extends VariantProps<typeof buttonVariants> {
	children: ReactNode;
	holdingLabel?: string;
	onConfirm: () => void | Promise<void>;
	durationMs?: number;
	disabled?: boolean;
	className?: string;
	celebrate?: boolean;
	fillTone?: "orange" | "coral" | "emerald";
}

/**
 * Requires pressing and holding for `durationMs` (default 800ms) while
 * filling a progress bar; releasing early cancels and springs back cleanly.
 */
export function HoldToConfirmButton({
	children,
	holdingLabel = "Hold...",
	onConfirm,
	durationMs = 800,
	disabled,
	className,
	variant = "destructive",
	size = "sm",
	celebrate = false,
	fillTone = "coral",
}: HoldToConfirmButtonProps) {
	const [holding, setHolding] = useState(false);
	const [progress, setProgress] = useState(0);
	const rafRef = useRef<number | null>(null);
	const startRef = useRef<number>(0);
	const btnRef = useRef<HTMLButtonElement>(null);

	function cancelHold() {
		if (rafRef.current !== null) {
			cancelAnimationFrame(rafRef.current);
			rafRef.current = null;
		}
		setHolding(false);
		setProgress(0);
	}

	useEffect(() => {
		return () => {
			if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
		};
	}, []);

	function startHold() {
		if (disabled) return;
		setHolding(true);
		startRef.current = performance.now();

		const tick = (now: number) => {
			const elapsed = now - startRef.current;
			const ratio = Math.min(1, elapsed / durationMs);
			setProgress(ratio);

			if (ratio >= 1) {
				cancelHold();
				if (celebrate && btnRef.current) {
					fireParticleBurst(btnRef.current);
				}
				void onConfirm();
				return;
			}
			rafRef.current = requestAnimationFrame(tick);
		};

		rafRef.current = requestAnimationFrame(tick);
	}

	const fillClass =
		fillTone === "emerald"
			? "bg-emerald-green/25"
			: fillTone === "orange"
				? "bg-signal-orange/25"
				: "bg-coral-red/20";

	return (
		<Button
			className={cn("relative select-none overflow-hidden", className)}
			disableAnimation
			disabled={disabled}
			onBlur={cancelHold}
			onKeyDown={(e) => {
				if ((e.key === " " || e.key === "Enter") && !e.repeat) {
					startHold();
				}
			}}
			onKeyUp={(e) => {
				if (e.key === " " || e.key === "Enter") {
					cancelHold();
				}
			}}
			onPointerCancel={cancelHold}
			onPointerDown={startHold}
			onPointerLeave={cancelHold}
			onPointerUp={cancelHold}
			ref={btnRef}
			size={size}
			type="button"
			variant={variant}
		>
			<motion.span
				aria-hidden="true"
				className={cn(
					"pointer-events-none absolute inset-0 origin-left",
					fillClass,
				)}
				style={{ scaleX: progress }}
			/>
			<span className="relative z-10 inline-flex items-center gap-1.5">
				{holding ? holdingLabel : children}
			</span>
		</Button>
	);
}
