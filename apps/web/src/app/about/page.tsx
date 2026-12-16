import type { Metadata } from "next";
import Link from "next/link";
import { MarketingNavbar } from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "About Replevy",
	description:
		"How Replevy records reimbursements: employees file receipts, managers approve, finance marks paid — with cost centre budgets, GSTIN checks and every step attributed.",
	alternates: { canonical: "/about" },
};

export default function AboutPage() {
	return (
		<div className="min-h-screen bg-background text-foreground" lang="en">
			<MarketingNavbar />
			<main className="mx-auto max-w-4xl space-y-10 px-6 py-16" id="main">
				<header className="flex flex-col gap-4">
					<h1 className="font-normal text-3xl tracking-[-0.02em] sm:text-4xl">
						About Replevy
					</h1>
					<p className="text-base text-muted-foreground leading-relaxed">
						Replevy is an Indian INR expense and reimbursement platform built in
						Mysuru, Karnataka, designed for startups, SMBs, and campus clubs that want
						financial rigor without spreadsheet chaos.
					</p>
				</header>

				<section className="grid gap-6 sm:grid-cols-2">
					<div className="rounded-xl border bg-card p-6">
						<h2 className="font-medium text-lg">Built for Indian finance teams</h2>
						<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
							Replevy works in INR first: GSTIN checksum validation, duplicate claim
							detection, cost centre budgets with caps, and CSV and PDF exports your
							accountant can read.
						</p>
					</div>
					<div className="rounded-xl border bg-card p-6">
						<h2 className="font-medium text-lg">A record, not a payment rail</h2>
						<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
							Replevy keeps the reimbursement record — who claimed what, who approved
							it, and what reference closed it out. Your team moves the money through
							its own bank.
						</p>
					</div>
				</section>

				<section className="flex flex-col gap-3 rounded-xl border bg-muted/20 p-6">
					<h2 className="font-medium text-lg">Security and separation</h2>
					<p className="text-muted-foreground text-sm leading-relaxed">
						Bank details are encrypted at rest and sealed into a report the moment it
						is submitted, so an approved figure cannot change afterwards. Receipts are
						readable only by people in your workspace, and a shared report is a
						read-only link you can revoke.
					</p>
					<div className="flex flex-wrap gap-4 pt-2 text-sm">
						<Link className="underline" href="/docs">
							Read API &amp; MCP Docs
						</Link>
						<Link className="underline" href="/pricing">
							View INR Pricing
						</Link>
						<Link className="underline" href="/contact">
							Contact Team
						</Link>
					</div>
				</section>
			</main>
		</div>
	);
}
