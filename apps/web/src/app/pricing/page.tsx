import type { Metadata } from "next";
import {
	MarketingNavbar,
	PricingSection,
} from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "Pricing",
	description:
		"Flat INR pricing per seat for teams and campuses. Every tier includes the same features; only the seat count differs.",
};

export default function PricingPage() {
	return (
		<div className="min-h-screen bg-background text-foreground" lang="en">
			<MarketingNavbar />
			<main id="main">
				<header className="mx-auto max-w-6xl px-6 pt-16 text-center">
					<h1 className="font-normal text-4xl tracking-[-0.02em] sm:text-5xl">
						Pricing
					</h1>
				</header>
				<PricingSection />
			</main>
		</div>
	);
}
