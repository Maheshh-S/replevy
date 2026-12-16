import { ArrowRightIcon, CheckIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingNavbar } from "@/components/marketing-landing";

interface SolutionData {
	slug: string;
	title: string;
	subtitle: string;
	highlights: string[];
}

const SOLUTIONS: Record<string, SolutionData> = {
	startups: {
		slug: "startups",
		title: "Expense records for fast-moving startups",
		subtitle:
			"Engineers and founders file travel, software and client expenses without a spreadsheet, and finance approves them from one place.",
		highlights: [
			"Duplicate claim detection before a second payment goes out",
			"Cost centre budgets with caps that update themselves",
			"Multi-currency claims in USD, INR, EUR, GBP, SGD and AED",
			"CSV, PDF and Tally XML exports your accountant can read",
		],
	},
	universities: {
		slug: "universities",
		title: "Club and fest reimbursements for colleges",
		subtitle:
			"Replace WhatsApp bill screenshots with cost centres per club, a faculty or treasurer approval step, and a record that survives the year.",
		highlights: [
			"A free ten-seat tier for club leads and treasurers",
			"A cost centre for each fest, club and hackathon",
			"Indian GSTIN validation on every claim, with receipts attached",
			"Read-only report links for faculty sign-off, revocable any time",
		],
	},
	nonprofits: {
		slug: "nonprofits",
		title: "Grant-ready expense records",
		subtitle:
			"Track every rupee or dollar against a restricted grant, and hand a reviewer the record instead of a folder of receipts.",
		highlights: [
			"Approval separated from submission, so nobody approves their own claim",
			"Every step kept: who submitted, who revised, who paid, and when",
			"Seven languages, including a right-to-left Arabic layout",
			"Read-only report links for external grant reviewers",
		],
	},
	"remote-teams": {
		slug: "remote-teams",
		title: "Multi-currency reimbursements for distributed teams",
		subtitle:
			"People file in their own currency; finance reads one ledger in its base currency, with the rate fixed at submission.",
		highlights: [
			"Foreign-currency claims converted once and fixed for the record",
			"Seven languages, including a right-to-left Arabic layout",
			"Domain auto-join so teammates appear in your workspace on first sign-in",
			"Slack and Discord alerts when a claim needs a decision",
		],
	},
};

export function generateStaticParams() {
	return Object.keys(SOLUTIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const data = SOLUTIONS[slug];
	if (!data) return {};
	return {
		title: data.title,
		description: data.subtitle,
		alternates: { canonical: `/solutions/${slug}` },
	};
}

export default async function SolutionPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const data = SOLUTIONS[slug];
	if (!data) notFound();

	return (
		<div className="min-h-screen bg-background text-foreground" lang="en">
			<MarketingNavbar />
			<main className="mx-auto max-w-3xl px-6 py-16" id="main">
				<h1 className="font-normal text-3xl tracking-[-0.02em] sm:text-4xl">
					{data.title}
				</h1>
				<p className="mt-3 text-base text-muted-foreground leading-relaxed">
					{data.subtitle}
				</p>

				<ul className="mt-8 flex flex-col gap-3 rounded-xl border bg-card p-6">
					{data.highlights.map((item) => (
						<li className="flex items-start gap-3 text-sm" key={item}>
							<CheckIcon
								aria-hidden="true"
								className="mt-0.5 size-4 shrink-0 text-muted-foreground"
							/>
							<span>{item}</span>
						</li>
					))}
				</ul>

				<div className="mt-8 flex flex-wrap gap-3">
					<Link
						className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground text-sm hover:bg-primary/90"
						href="/auth"
					>
						Start free workspace
						<ArrowRightIcon className="size-4" />
					</Link>
					<Link
						className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 font-medium text-sm hover:bg-muted"
						href="/pricing"
					>
						See pricing
					</Link>
				</div>
			</main>
		</div>
	);
}
