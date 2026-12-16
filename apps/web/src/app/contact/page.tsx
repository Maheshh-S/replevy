import type { Metadata } from "next";
import Link from "next/link";
import { MarketingNavbar } from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "Contact Replevy",
	description:
		"Get in touch with the Replevy team for onboarding, workspace setup, or support.",
	alternates: { canonical: "/contact" },
};

export default function ContactPage() {
	return (
		<div className="min-h-screen bg-background text-foreground" lang="en">
			<MarketingNavbar />
			<main className="mx-auto max-w-3xl space-y-8 px-6 py-16" id="main">
				<header className="space-y-3">
					<h1 className="font-normal text-3xl tracking-[-0.02em] sm:text-4xl">
						Contact Replevy
					</h1>
					<p className="text-base text-muted-foreground leading-relaxed">
						Questions about setting up your workspace, bringing your team on, or
						moving to a larger plan? Reach out directly.
					</p>
				</header>

				<section className="grid gap-6 sm:grid-cols-2">
					<div className="rounded-xl border bg-card p-6">
						<h2 className="font-medium text-base">Support and onboarding</h2>
						<p className="mt-2 text-muted-foreground text-sm">
							Email us anytime for workspace onboarding, export setup, or custom
							identity inquiries.
						</p>
						<a
							className="mt-3 inline-block font-medium text-sm underline"
							href="mailto:maheshdotwork@gmail.com"
						>
							maheshdotwork@gmail.com
						</a>
					</div>

					<div className="rounded-xl border bg-card p-6">
						<h2 className="font-medium text-base">Location and source</h2>
						<p className="mt-2 text-muted-foreground text-sm">
							Mysuru, Karnataka, India
						</p>
						<a
							className="mt-3 inline-block font-medium text-sm underline"
							href="https://github.com/Maheshh-S/reimbursex"
							rel="noopener noreferrer"
							target="_blank"
						>
							github.com/Maheshh-S/reimbursex
						</a>
					</div>
				</section>

				<section className="rounded-xl border bg-muted/20 p-6 text-muted-foreground text-sm">
					<p>
						Looking for technical setup instructions? Visit our{" "}
						<Link className="text-foreground underline" href="/docs">
							API and MCP documentation
						</Link>{" "}
						or inspect{" "}
						<a className="text-foreground underline" href="/llms.txt">
							/llms.txt
						</a>
						.
					</p>
				</section>
			</main>
		</div>
	);
}
