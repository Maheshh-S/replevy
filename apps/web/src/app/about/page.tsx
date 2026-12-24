import type { Metadata } from "next";
import Link from "next/link";
import {
	MarketingFooter,
	MarketingNavbar,
} from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "About ReimburseX",
	description:
		"How ReimburseX connects Claude/Cursor via 13-tool MCP, enforces cost centre budgets and GSTIN checks, converts 30+ currencies live, and settles claims via UPI QR.",
	alternates: { canonical: "/about" },
};

export default function AboutPage() {
	return (
		<div className="min-h-screen bg-white text-foreground" lang="en">
			<MarketingNavbar tone="on-light" />
			<main className="mx-auto max-w-[1200px] space-y-16 px-6 py-20" id="main">
				<header className="max-w-3xl space-y-5">
					<p className="font-medium text-[12px] text-signal-orange uppercase tracking-[0.03em]">
						About ReimburseX
					</p>
					<h1 className="font-medium text-[44px] text-ink-roast leading-[1.05] tracking-[0.01em] sm:text-[72px] sm:leading-[1.0]">
						Financial rigor without{" "}
						<span className="text-signal-orange">spreadsheet chaos.</span>
					</h1>
					<p className="text-[20px] text-ink-roast/80 leading-[1.45]">
						Built in Mysuru, Karnataka, ReimburseX is an expense and reimbursement
						platform for startups, finance teams, and campus organizations—combining
						multi-currency FX, pre-spend guardrails, and instant UPI QR settlements
						with a zero-AI Streamable HTTP MCP server.
					</p>
				</header>

				<section className="grid gap-6 sm:grid-cols-3">
					<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
						<p className="font-medium text-[#fb2d54] text-[12px] uppercase tracking-[0.03em]">
							Global &amp; Multi-Currency
						</p>
						<h2 className="mt-4 font-medium text-[23px] text-ink-roast leading-[1.2]">
							30+ currencies &amp; 7 languages
						</h2>
						<p className="mt-3 text-muted-foreground text-sm leading-relaxed">
							Submit receipts in any currency with live ECB/FX rates locked at
							submission, across English, Hindi, German, Spanish, French, Japanese, and
							Arabic (RTL).
						</p>
					</div>

					<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
						<p className="font-medium text-[#34c771] text-[12px] uppercase tracking-[0.03em]">
							Controls &amp; Compliance
						</p>
						<h2 className="mt-4 font-medium text-[23px] text-ink-roast leading-[1.2]">
							Cost centres &amp; GSTIN checks
						</h2>
						<p className="mt-3 text-muted-foreground text-sm leading-relaxed">
							Enforce pre-spend approvals, budget caps, receipt thresholds, duplicate
							claim detection, and Mod-36 Indian GSTIN validation on every claim.
						</p>
					</div>

					<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
						<p className="font-medium text-[#477ee9] text-[12px] uppercase tracking-[0.03em]">
							Agent-Native MCP
						</p>
						<h2 className="mt-4 font-medium text-[23px] text-ink-roast leading-[1.2]">
							13 tools, zero AI markup
						</h2>
						<p className="mt-3 text-muted-foreground text-sm leading-relaxed">
							Connect Claude, Cursor, or ChatGPT in one click via Universal Browser
							Device Auth. Your team uses their existing AI subscription.
						</p>
					</div>
				</section>

				<section className="rounded-[16px] bg-primary/[0.05] p-8">
					<h2 className="font-medium text-[33px] text-ink-roast leading-[1.2]">
						Security and sealed audit records
					</h2>
					<p className="mt-3 max-w-3xl text-base text-ink-roast/80 leading-relaxed">
						UPI IDs and bank details are encrypted with AES-256-GCM and frozen into an
						immutable snapshot the moment a report is submitted. Receipts are served
						through an authenticated workspace proxy, and shared audit links can be
						revoked anytime.
					</p>
					<div className="mt-6 flex flex-wrap gap-6 text-sm">
						<Link
							className="font-medium text-signal-orange underline underline-offset-4 hover:text-ink-roast"
							href="/docs"
						>
							Read API &amp; MCP Docs
						</Link>
						<Link
							className="font-medium text-signal-orange underline underline-offset-4 hover:text-ink-roast"
							href="/pricing"
						>
							View Pricing
						</Link>
						<Link
							className="font-medium text-signal-orange underline underline-offset-4 hover:text-ink-roast"
							href="/contact"
						>
							Contact Team
						</Link>
					</div>
				</section>
			</main>
			<MarketingFooter />
		</div>
	);
}
