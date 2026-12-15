import { Badge } from "@reimbursex/ui";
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
		title: "Replevy vs Expensify (2026 Comparison)",
		summary:
			"Compare Replevy and Expensify on AI filing via MCP, server-side AI pricing markup, multi-currency FX, Indian UPI QR + GSTIN compliance, and shareable audit links.",
		rows: [
			{
				feature: "Claude / Cursor / ChatGPT MCP Filing",
				replevy: "Native 11-tool Streamable HTTP MCP (/api/mcp)",
				competitor: "Closed proprietary chat; no remote MCP",
			},
			{
				feature: "AI Token / Seat Markup",
				replevy: "₹0 AI markup (bring your own AI subscription)",
				competitor: "Bundled per-user subscription tiers",
			},
			{
				feature: "Indian UPI QR & GSTIN Mod-36",
				replevy: "Built-in Mod-36 checksum & one-scan UPI QR",
				competitor: "US/card-centric; no native UPI QR",
			},
			{
				feature: "Multi-Currency & 7-Language RTL",
				replevy: "30+ ECB FX currencies + 7 languages (incl. Arabic RTL)",
				competitor: "Multi-currency supported on higher tiers",
			},
			{
				feature: "External Auditor Share Links",
				replevy: "HMAC-SHA256 signed read-only links (/r/[token])",
				competitor: "Requires workspace seat or PDF export",
			},
		],
		verdict:
			"Choose Replevy if your team already uses Claude or Cursor and wants zero AI markup, fast multi-currency claims, or native Indian UPI QR & GSTIN compliance.",
	},
	"replevy-vs-zoho-expense": {
		slug: "replevy-vs-zoho-expense",
		competitor: "Zoho Expense",
		title: "Replevy vs Zoho Expense (2026 Comparison)",
		summary:
			"Compare Replevy and Zoho Expense on AI-native MCP workflows, campus/startup onboarding speed, Cost Center budgets, and transparent open-protocol integrations.",
		rows: [
			{
				feature: "AI-First Submission via MCP",
				replevy: "File, audit, and approve directly from Claude/Cursor",
				competitor: "Zia OCR inside Zoho UI only",
			},
			{
				feature: "Setup Time for Startups & Clubs",
				replevy: "60-second preset onboarding + Interactive Tour",
				competitor: "Heavy ERP-style configuration",
			},
			{
				feature: "Security & Banking Snapshots",
				replevy: "AES-256-GCM encrypted + immutable submission snapshots",
				competitor: "Standard account-level storage",
			},
			{
				feature: "Instant UPI QR & Tally XML",
				replevy: "Instant UPI QR payouts + Tally Prime XML export",
				competitor: "Zoho Books native; manual bank batching",
			},
			{
				feature: "Free Campus / Beta Tier",
				replevy: "Up to 10 members free with full MCP access",
				competitor: "Limited to 3 users on free plan",
			},
		],
		verdict:
			"Choose Replevy for AI-native expense filing via MCP, 10-seat free campus/startup tier, and instant UPI QR + multi-currency FX without Zoho suite lock-in.",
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
				name: `How does Replevy compare to ${data.competitor}?`,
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
				<Badge variant="outline">Comparison • Updated 2026</Badge>
				<h1 className="mt-4 font-bold text-3xl tracking-tight sm:text-4xl">
					{data.title}
				</h1>
				<p className="mt-3 text-base text-muted-foreground leading-relaxed">
					{data.summary}
				</p>

				<div className="mt-8 overflow-x-auto rounded-xl border">
					<table className="w-full text-start text-sm">
						<thead className="border-b bg-muted/40">
							<tr>
								<th className="px-4 py-3 font-semibold">Capability</th>
								<th className="px-4 py-3 font-semibold">Replevy</th>
								<th className="px-4 py-3 font-semibold">{data.competitor}</th>
							</tr>
						</thead>
						<tbody className="divide-y">
							{data.rows.map((row) => (
								<tr key={row.feature}>
									<td className="px-4 py-3 font-medium">{row.feature}</td>
									<td className="px-4 py-3">
										<span className="inline-flex items-start gap-1.5 text-emerald-700 dark:text-emerald-400">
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
					<h2 className="font-semibold text-base">Bottom Line</h2>
					<p className="mt-1 text-muted-foreground text-sm">{data.verdict}</p>
					<div className="mt-4 flex flex-wrap gap-3">
						<Link
							className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground text-sm hover:bg-primary/90"
							href="/auth"
						>
							Start Free Workspace
							<ArrowRightIcon className="size-4" />
						</Link>
						<Link
							className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-medium text-sm hover:bg-muted"
							href="/pricing"
						>
							View Transparent Pricing
						</Link>
					</div>
				</div>
			</main>
		</div>
	);
}
