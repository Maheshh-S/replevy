import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
	title: "Developers — Settings",
};

export default function DevelopersLayout({
	children,
}: {
	children: ReactNode;
}) {
	return children;
}
