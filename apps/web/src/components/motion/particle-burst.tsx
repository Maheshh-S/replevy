const JETON_PARTICLE_COLORS = ["#f73b20", "#34c771", "#477ee9", "#fb2d54"];

/**
 * Emits a tiny, tasteful 10-particle burst from an element's center to
 * celebrate a completed action (submission, approval, settlement, pairing).
 */
export function fireParticleBurst(target: HTMLElement | null): void {
	if (typeof document === "undefined" || !target) return;
	if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

	const rect = target.getBoundingClientRect();
	const originX = rect.left + rect.width / 2;
	const originY = rect.top + rect.height / 2;

	const container = document.createElement("div");
	container.style.position = "fixed";
	container.style.inset = "0";
	container.style.pointerEvents = "none";
	container.style.zIndex = "9999";
	document.body.appendChild(container);

	const count = 10;
	for (let i = 0; i < count; i++) {
		const dot = document.createElement("span");
		const size = i % 2 === 0 ? 6 : 4;
		const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
		const distance = 28 + Math.random() * 26;
		const dx = Math.cos(angle) * distance;
		const dy = Math.sin(angle) * distance;

		dot.style.position = "fixed";
		dot.style.left = `${originX}px`;
		dot.style.top = `${originY}px`;
		dot.style.width = `${size}px`;
		dot.style.height = `${size}px`;
		dot.style.borderRadius = "9999px";
		dot.style.backgroundColor =
			JETON_PARTICLE_COLORS[i % JETON_PARTICLE_COLORS.length] ?? "#f73b20";
		container.appendChild(dot);

		dot.animate(
			[
				{ transform: "translate(-50%, -50%) scale(0.4)", opacity: 1 },
				{
					transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1)`,
					opacity: 0,
				},
			],
			{
				duration: 520,
				easing: "cubic-bezier(0.16, 1, 0.3, 1)",
				fill: "forwards",
			},
		);
	}

	setTimeout(() => {
		container.remove();
	}, 580);
}
