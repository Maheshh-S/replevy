import { ArrowRightIcon, CheckIcon, MinusIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MarketingNavbar } from "@/components/marketing-landing";

interface ComparisonData {
	slug: string;
	competitor: string;
	title: string;
	summary: string;
	rows: { feature: string; replevy: string; competitor: string }[];
	verdict: string;
}

const COMPARISONS: Record<string, ComparisonData> = {
	"replevy-vs-expensify": {
		slug: "replevy-vs-expensify",
		competitor: "Expensify",
		title: "ReimburseX vs Expensify (2026 Comparison)",
		summary:
			"Compare ReimburseX and Expensify on multi-currency claims, cost centre budgets, GSTIN checks, approval history and read-only auditor links.",
		rows: [
			{
				feature: "File a claim without opening a spreadsheet",
				replevy: "Structured reports with receipts attached to each expense",
				competitor: "Receipt-led entry, same as any expense app",
			},
			{
				feature: "Pricing model",
				replevy: "Flat INR per seat; every feature on every tier",
				competitor: "Per-user tiers with feature gating",
			},
			{
				feature: "Indian GSTIN validation",
				replevy: "Built-in GSTIN checksum validation on every claim",
				competitor: "Requires a separate compliance step",
			},
			{
				feature: "Multi-currency and languages",
				replevy:
					"Foreign-currency claims at a rate fixed on submission, 7 languages incl. Arabic RTL",
				competitor: "Multi-currency on higher tiers; fewer languages",
			},
			{
				feature: "Sharing a claim with an auditor",
				replevy: "Read-only link to a single report, revocable at any time",
				competitor: "Requires a workspace seat or a PDF export",
			},
		],
		verdict:
			"Choose ReimburseX if you want one exact record of every reimbursement — multi-currency, GSTIN-checked, and readable by an auditor through a link you control.",
	},
	"replevy-vs-zoho-expense": {
		slug: "replevy-vs-zoho-expense",
		competitor: "Zoho Expense",
		title: "ReimburseX vs Zoho Expense (2026 Comparison)",
		summary:
			"Compare ReimburseX and Zoho Expense on setup time, cost centre budgets, approval history and how quickly a small team can start filing.",
		rows: [
			{
				feature: "Getting started",
				replevy: "Preset workspace, invited members, filing within minutes",
				competitor: "ERP-style configuration before the first claim",
			},
			{
				feature: "Approval history",
				replevy: "Every submission, revision and payment attributed to a person",
				competitor: "Status changes without a visible trail",
			},
			{
				feature: "Bank details at submission",
				replevy:
					"Encrypted at rest, then sealed so an approved figure cannot change",
				competitor: "Standard account-level storage",
			},
			{
				feature: "Exports",
				replevy: "CSV and PDF your accountant can read; Tally Prime XML",
				competitor: "Native to the Zoho Books ecosystem",
			},
			{
				feature: "Entry tier",
				replevy: "Up to 10 members free, every feature included",
				competitor: "Limited seats on the free plan",
			},
		],
		verdict:
			"Choose ReimburseX if you want a small team filing claims this week — a free ten-seat tier, multi-currency records, and no suite lock-in.",
	},
};

export function generateStaticParams() {
	return Object.keys(COMPARISONS).map((slug) => ({ slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const data = COMPARISONS[slug];
	if (!data) return {};
	return {
		title: data.title,
		description: data.summary,
		alternates: { canonical: `/compare/${slug}` },
	};
}

export default async function ComparePage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const data = COMPARISONS[slug];
	if (!data) notFound();

	const schema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		mainEntity: [
			{
				"@type": "Question",
				name: `How does ReimburseX compare to ${data.competitor}?`,
				acceptedAnswer: {
					"@type": "Answer",
					text: data.verdict,
				},
			},
		],
	};

	return (
		<div className="min-h-screen bg-background text-foreground" lang="en">
			<script
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD
				dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
				type="application/ld+json"
			/>
			<MarketingNavbar />
			<main className="mx-auto max-w-4xl px-6 py-16" id="main">
				<h1 className="font-normal text-heading sm:text-heading-lg">
					{data.title}
				</h1>
				<p className="mt-3 text-base text-muted-foreground leading-relaxed">
					{data.summary}
				</p>

				<div className="mt-8 overflow-x-auto rounded-xl border">
					<table className="w-full text-start text-sm">
						<thead className="border-b bg-muted/40">
							<tr>
								<th className="px-4 py-3 font-medium">Capability</th>
								<th className="px-4 py-3 font-medium">ReimburseX</th>
								<th className="px-4 py-3 font-medium">{data.competitor}</th>
							</tr>
						</thead>
						<tbody className="divide-y">
							{data.rows.map((row) => (
								<tr key={row.feature}>
									<td className="px-4 py-3 font-medium">{row.feature}</td>
									<td className="px-4 py-3">
										<span className="inline-flex items-start gap-1.5 text-foreground">
											<CheckIcon className="mt-0.5 size-4 shrink-0" />
											{row.replevy}
										</span>
									</td>
									<td className="px-4 py-3 text-muted-foreground">
										<span className="inline-flex items-start gap-1.5">
											<MinusIcon className="mt-0.5 size-4 shrink-0" />
											{row.competitor}
										</span>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>

				<div className="mt-8 rounded-xl border bg-muted/20 p-6">
					<h2 className="font-medium text-base">Bottom line</h2>
					<p className="mt-1 text-muted-foreground text-sm">{data.verdict}</p>
					<div className="mt-4 flex flex-wrap gap-3">
						<Link
							className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground text-sm hover:bg-primary/90"
							href="/auth"
						>
							Start free workspace
							<ArrowRightIcon className="size-4" />
						</Link>
						<Link
							className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-medium text-sm hover:bg-muted"
							href="/pricing"
						>
							See pricing
						</Link>
					</div>
				</div>
			</main>
		</div>
	);
}
