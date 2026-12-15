import type { Metadata } from "next";
import {
	MarketingNavbar,
	PricingSection,
} from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "Pricing",
	description:
		"Simple INR seat-based pricing with zero AI markup for Indian startups, SMBs, and college clubs.",
};

export default function PricingPage() {
	return (
		<div className="min-h-screen bg-background text-foreground" lang="en">
			<MarketingNavbar />
			<main id="main">
				<header className="mx-auto max-w-6xl px-6 pt-16 text-center">
					<h1 className="font-bold text-4xl tracking-tight sm:text-5xl">Pricing</h1>
				</header>
				<PricingSection />
			</main>
		</div>
	);
}
