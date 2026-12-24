import type { Metadata } from "next";
import {
	MarketingFooter,
	MarketingNavbar,
	PricingSection,
} from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "Pricing",
	description:
		"Flat INR pricing per seat for teams and campuses. Every tier includes the same features; only the seat count differs.",
};

const PRICING_FAQS = [
	{
		question: "How does pricing work?",
		answer:
			"You pay per seat. Every tier includes the same features; the tiers differ only in how many people can work in the workspace.",
	},
	{
		question: "Which languages are supported?",
		answer:
			"Seven: English, Hindi, German, Spanish, French, Japanese and Arabic, including a right-to-left layout for Arabic.",
	},
	{
		question: "Does ReimburseX include AI fees?",
		answer:
			"No. ReimburseX runs zero server-side AI. Connect Claude, Cursor, or ChatGPT via our 13-tool Streamable HTTP MCP server using your existing AI plan.",
	},
	{
		question: "Who moves the money?",
		answer:
			"Your team does. ReimburseX generates instant UPI QR codes for Indian payouts and records UTR or Razorpay payout references against the claim.",
	},
	{
		question: "How are bank details and receipts protected?",
		answer:
			"Bank details are encrypted at rest and sealed into the report when it is submitted, so approved figures cannot change. Receipts are visible only to people in your workspace, and a shared report is a read-only link that can be revoked.",
	},
];

export default function PricingPage() {
	return (
		<div className="min-h-screen bg-white text-foreground" lang="en">
			<MarketingNavbar tone="on-light" />
			<main id="main">
				<header className="mx-auto max-w-[1200px] px-6 pt-20 pb-12 lg:pt-24">
					<h1
						className="font-medium text-[clamp(2.75rem,7.2vw,4.5rem)] text-ink-roast leading-[1.0] tracking-[0.01em]"
						dir="ltr"
					>
						Pricing that scales with your{" "}
						<span className="text-signal-orange">team</span>
					</h1>
					<p className="mt-5 max-w-xl text-lg text-muted-foreground leading-relaxed">
						Every tier has the same features. The only difference is how many people
						can work in the workspace.
					</p>
					<p className="mt-8 font-mono text-[10px] text-muted-foreground uppercase leading-relaxed tracking-[0.16em]">
						<bdi dir="ltr">Every tier, same features · Only seat count changes</bdi>
					</p>
				</header>

				<PricingSection />

				<section className="mx-auto max-w-[1200px] px-6 pb-20" id="faq">
					<h2 className="font-medium text-[44px] text-ink-roast leading-[1.1] tracking-[0.01em]">
						Pricing, <span className="text-signal-orange">answered.</span>
					</h2>
					<div className="mt-10 divide-y divide-sand-wash border-sand-wash border-y">
						{PRICING_FAQS.map((item) => (
							<details className="group py-6" key={item.question}>
								<summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 [&::-webkit-details-marker]:hidden">
									<span className="font-medium text-[23px] text-ink-roast leading-[1.2] tracking-[0.01em]">
										{item.question}
									</span>
									<span
										aria-hidden="true"
										className="font-mono text-lg text-muted-foreground transition-transform group-open:rotate-45"
									>
										+
									</span>
								</summary>
								<p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
									{item.answer}
								</p>
							</details>
						))}
					</div>
				</section>
			</main>
			<MarketingFooter />
		</div>
	);
}
