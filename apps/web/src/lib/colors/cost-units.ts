import type { CostUnitColor } from "@reimbursex/db";

type CostUnitColors = Record<CostUnitColor, { fill: string; text: string }>;

/**
 * Cost-unit markers are a neutral ink ramp, not a hue picker (DESIGN.md §2:
 * one accent, no chromatic accents). The enum keys are stored in the database
 * and keep their names; only what each one draws with changed. Dark means the
 * first half of the ramp, light the second, and the label carries the meaning.
 */
export const COST_UNIT_COLORS: CostUnitColors = {
	RED: { fill: "#160f0c", text: "#160f0c" },
	ORANGE: { fill: "#221b17", text: "#160f0c" },
	AMBER: { fill: "#2d2622", text: "#160f0c" },
	YELLOW: { fill: "#39322d", text: "#160f0c" },
	LIME: { fill: "#453e38", text: "#160f0c" },
	GREEN: { fill: "#514a44", text: "#160f0c" },
	EMERALD: { fill: "#5c554f", text: "#160f0c" },
	TEAL: { fill: "#68615a", text: "#160f0c" },
	CYAN: { fill: "#746d65", text: "#160f0c" },
	SKY: { fill: "#7f7870", text: "#160f0c" },
	BLUE: { fill: "#8b847b", text: "#160f0c" },
	INDIGO: { fill: "#979086", text: "#160f0c" },
	VIOLET: { fill: "#a29b91", text: "#160f0c" },
	PURPLE: { fill: "#aea79d", text: "#160f0c" },
	FUCHSIA: { fill: "#bab3a8", text: "#160f0c" },
	PINK: { fill: "#c6bfb3", text: "#160f0c" },
	ROSE: { fill: "#d1cabe", text: "#160f0c" },
	BASE: { fill: "#ddd6c9", text: "#160f0c" },
};
