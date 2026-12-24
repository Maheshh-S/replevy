"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
	type ReactNode,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { cn } from "@/lib/utils";

interface FloatingSelectionToolbarProps {
	children: ReactNode;
	className?: string;
	onQuote?: (selectedText: string) => void;
}

interface SelectionCoords {
	top: number;
	left: number;
	text: string;
}

/**
 * Brings Copy / Quote controls right above text the user highlights inside
 * descriptions, audit trails, comments, or documentation.
 */
export function FloatingSelectionToolbar({
	children,
	className,
	onQuote,
}: FloatingSelectionToolbarProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const [selection, setSelection] = useState<SelectionCoords | null>(null);
	const [copied, setCopied] = useState(false);

	const updateSelection = useCallback(() => {
		const sel = window.getSelection();
		if (!sel || sel.isCollapsed || !containerRef.current) {
			setSelection(null);
			return;
		}
		const text = sel.toString().trim();
		if (!text) {
			setSelection(null);
			return;
		}
		const anchorNode = sel.anchorNode;
		if (!anchorNode || !containerRef.current.contains(anchorNode)) {
			setSelection(null);
			return;
		}
		const range = sel.getRangeAt(0);
		const rect = range.getBoundingClientRect();
		const containerRect = containerRef.current.getBoundingClientRect();
		setSelection({
			top: rect.top - containerRect.top - 42,
			left: Math.max(8, rect.left - containerRect.left + rect.width / 2),
			text,
		});
		setCopied(false);
	}, []);

	useEffect(() => {
		document.addEventListener("selectionchange", updateSelection);
		return () => {
			document.removeEventListener("selectionchange", updateSelection);
		};
	}, [updateSelection]);

	return (
		<div className={cn("relative", className)} ref={containerRef}>
			<AnimatePresence>
				{selection && (
					<motion.div
						animate={{ opacity: 1, y: 0, scale: 1 }}
						className="absolute z-40 flex -translate-x-1/2 items-center gap-1 rounded-[12px] bg-ink-roast px-2 py-1 text-white shadow-[0_8px_24px_0_rgba(247,59,32,0.18)]"
						exit={{ opacity: 0, y: 4, scale: 0.96 }}
						initial={{ opacity: 0, y: 6, scale: 0.94 }}
						style={{ top: selection.top, left: selection.left }}
						transition={{ duration: 0.14 }}
					>
						<button
							className="inline-flex items-center gap-1 rounded-[8px] px-2 py-1 font-medium text-xs hover:bg-white/10"
							onMouseDown={async (e) => {
								e.preventDefault();
								await navigator.clipboard.writeText(selection.text);
								setCopied(true);
								setTimeout(() => setSelection(null), 650);
							}}
							type="button"
						>
							{copied ? (
								<>
									<CheckIcon className="size-3 text-emerald-green" />
									Copied
								</>
							) : (
								<>
									<CopyIcon className="size-3" />
									Copy
								</>
							)}
						</button>
						{onQuote && (
							<button
								className="inline-flex items-center rounded-[8px] px-2 py-1 font-medium text-signal-orange text-xs hover:bg-white/10"
								onMouseDown={(e) => {
									e.preventDefault();
									onQuote(selection.text);
									setSelection(null);
								}}
								type="button"
							>
								Quote
							</button>
						)}
					</motion.div>
				)}
			</AnimatePresence>
			{children}
		</div>
	);
}
