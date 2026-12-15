import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
	title: "Pre-spend",
};

export default function PreSpendLayout({ children }: { children: ReactNode }) {
	return children;
}
