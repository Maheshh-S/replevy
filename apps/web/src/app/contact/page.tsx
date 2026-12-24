import type { Metadata } from "next";
import Link from "next/link";
import {
	MarketingFooter,
	MarketingNavbar,
} from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "Contact ReimburseX",
	description:
		"Reach the ReimburseX team for workspace onboarding, MCP integrations, enterprise inquiries, or support.",
	alternates: { canonical: "/contact" },
};

export default function ContactPage() {
	return (
		<div className="min-h-screen bg-white text-foreground" lang="en">
			<MarketingNavbar tone="on-light" />
			<main className="mx-auto max-w-[1200px] space-y-12 px-6 py-20" id="main">
				<header className="max-w-2xl space-y-4">
					<p className="font-medium text-[12px] text-signal-orange uppercase tracking-[0.03em]">
						Contact
					</p>
					<h1 className="font-medium text-[44px] text-ink-roast leading-[1.05] tracking-[0.01em] sm:text-[64px]">
						Talk to the <span className="text-signal-orange">ReimburseX</span> team.
					</h1>
					<p className="text-[18px] text-ink-roast/80 leading-[1.5]">
						Questions about setting up your organization, connecting Claude or Cursor
						via MCP, or migrating from spreadsheets? Reach out directly.
					</p>
				</header>

				<section className="grid gap-6 sm:grid-cols-2">
					<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
						<h2 className="font-medium text-[23px] text-ink-roast leading-[1.2]">
							Support &amp; onboarding
						</h2>
						<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
							Email us anytime for workspace setup, CSV/PDF export workflows, or custom
							domain onboarding.
						</p>
						<a
							className="mt-4 inline-block font-medium text-signal-orange text-sm underline underline-offset-4 hover:text-ink-roast"
							href="mailto:maheshdotwork@gmail.com"
						>
							maheshdotwork@gmail.com
						</a>
					</div>

					<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
						<h2 className="font-medium text-[23px] text-ink-roast leading-[1.2]">
							Engineering &amp; source
						</h2>
						<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
							Mysuru, Karnataka, India
						</p>
						<a
							className="mt-4 inline-block font-medium text-signal-orange text-sm underline underline-offset-4 hover:text-ink-roast"
							href="https://github.com/Maheshh-S/reimbursex"
							rel="noopener noreferrer"
							target="_blank"
						>
							github.com/Maheshh-S/reimbursex
						</a>
					</div>
				</section>

				<section className="rounded-[16px] bg-primary/[0.05] p-6 text-ink-roast/80 text-sm">
					<p>
						Looking for technical setup instructions? Visit our{" "}
						<Link
							className="font-medium text-signal-orange underline underline-offset-4"
							href="/docs"
						>
							API and MCP documentation
						</Link>{" "}
						or inspect{" "}
						<a
							className="font-medium text-signal-orange underline underline-offset-4"
							href="/llms.txt"
						>
							/llms.txt
						</a>
						.
					</p>
				</section>
			</main>
			<MarketingFooter />
		</div>
	);
}
