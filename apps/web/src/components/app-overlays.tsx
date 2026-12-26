"use client";

import dynamic from "next/dynamic";

const ProductTour = dynamic(
	() => import("@/components/product-tour").then((m) => m.ProductTour),
	{ ssr: false },
);

const CommandPalette = dynamic(
	() =>
		import("@/components/command-palette/command-palette").then(
			(m) => m.CommandPalette,
		),
	{ ssr: false },
);

export function AppOverlays({ isAdmin }: { isAdmin: boolean }) {
	return (
		<>
			<ProductTour />
			<CommandPalette isAdmin={isAdmin} />
		</>
	);
}
