/**
 * Triggers a radial View Transition reveal originating from the exact click
 * coordinates, falling back to a direct callback when View Transitions or
 * reduced motion preferences dictate.
 */
export function triggerRadialReveal(
	event: { clientX?: number; clientY?: number } | null | undefined,
	update: () => void | Promise<void>,
): void {
	if (typeof document === "undefined") {
		void update();
		return;
	}

	const prefersReduced =
		typeof window !== "undefined" &&
		window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

	const startViewTransition = (
		document as Document & {
			startViewTransition?: (cb: () => void | Promise<void>) => {
				ready: Promise<void>;
			};
		}
	).startViewTransition;

	if (!startViewTransition || prefersReduced) {
		void update();
		return;
	}

	const x = event?.clientX ?? window.innerWidth / 2;
	const y = event?.clientY ?? 32;
	const maxRadius = Math.hypot(
		Math.max(x, window.innerWidth - x),
		Math.max(y, window.innerHeight - y),
	);

	document.documentElement.style.setProperty("--reveal-x", `${x}px`);
	document.documentElement.style.setProperty("--reveal-y", `${y}px`);
	document.documentElement.style.setProperty("--reveal-r", `${maxRadius}px`);

	const transition = startViewTransition.call(document, async () => {
		await update();
	});

	void transition.ready
		.then(() => {
			document.documentElement.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${maxRadius}px at ${x}px ${y}px)`,
					],
				},
				{
					duration: 420,
					easing: "cubic-bezier(0.22, 1, 0.36, 1)",
					pseudoElement: "::view-transition-new(root)",
				},
			);
		})
		.catch(() => {
			// View transition aborted or unsupported pseudo-element — safe no-op.
		});
}
