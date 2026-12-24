import type { Metadata } from "next";
import Link from "next/link";
import {
	MarketingFooter,
	MarketingNavbar,
} from "@/components/marketing-landing";
import { FloatingSelectionToolbar } from "@/components/motion";

export const metadata: Metadata = {
	title: "ReimburseX API & MCP Server Documentation",
	description:
		"Official developer documentation for the ReimburseX Streamable HTTP MCP server (/api/mcp), OAuth 2.1 browser authorization, REST API v1, and all 13 expense, pre-spend & finance audit tools.",
	alternates: { canonical: "/docs" },
};

const MCP_TOOLS = [
	{
		name: "list_cost_centers",
		desc: "List active Cost Centers and Cost Center Groups in your organization.",
	},
	{
		name: "check_budget_status",
		desc:
			"Inspect live Cost Center spend, remaining budget, and org receipt policy thresholds.",
	},
	{
		name: "list_bank_accounts",
		desc: "List saved UPI / Bank payout destinations for the authenticated user.",
	},
	{
		name: "list_expense_reports",
		desc: "Filter and list expense reports by status or workspace scope.",
	},
	{
		name: "get_expense_report",
		desc:
			"Fetch full report details, itemized expenses, attachments, and audit events.",
	},
	{
		name: "create_expense_report",
		desc:
			"Create a new DRAFT expense report assigned to a Cost Center and payout account.",
	},
	{
		name: "add_expense_to_report",
		desc:
			"Add RECEIPT, TRAVEL (distance * km rate), or FOOD items to a draft report.",
	},
	{
		name: "submit_expense_report",
		desc:
			"Validate policy guardrails and snapshot banking details for admin review.",
	},
	{
		name: "review_expense_report",
		desc:
			"Admin-only tool to ACCEPT, REJECT, REQUEST_REVISION, or mark PAID with UTR.",
	},
	{
		name: "audit_pending_claims",
		desc:
			"Scan pending reports for duplicates, missing receipts, and GSTIN checksum validity.",
	},
	{
		name: "get_spend_analytics",
		desc:
			"Aggregate workspace spend by status, expense category, and Cost Center.",
	},
	{
		name: "request_pre_spend",
		desc:
			"Submit a pre-spend or travel budget approval request before incurring an expense.",
	},
	{
		name: "review_pre_spend",
		desc:
			"Admin-only tool to approve or reject PENDING pre-spend budget requests.",
	},
];

export default function DocsPage() {
	return (
		<div className="min-h-screen bg-white text-foreground" lang="en">
			<MarketingNavbar tone="on-light" />
			<main className="mx-auto max-w-[1200px] space-y-12 px-6 py-20" id="main">
				<header className="max-w-3xl space-y-4">
					<p className="font-medium text-[12px] text-signal-orange uppercase tracking-[0.03em]">
						Developer &amp; Agent Docs
					</p>
					<h1 className="font-medium text-[44px] text-ink-roast leading-[1.05] tracking-[0.01em] sm:text-[64px]">
						ReimburseX <span className="text-signal-orange">MCP &amp; API</span> Docs
					</h1>
					<p className="text-[18px] text-ink-roast/80 leading-[1.5]">
						Connect Claude Desktop, Cursor, ChatGPT, or custom agents to ReimburseX
						using our 13-tool Streamable HTTP Model Context Protocol (MCP) server—with
						zero server-side AI fees.
					</p>
				</header>

				<FloatingSelectionToolbar className="space-y-12">
					<section className="space-y-4 rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
						<h2 className="font-medium text-[23px] text-ink-roast">
							Endpoint &amp; Authentication
						</h2>
						<ul className="space-y-2 text-muted-foreground text-sm">
							<li>
								<strong className="font-medium text-ink-roast">MCP Endpoint:</strong>{" "}
								<code className="rounded bg-primary/[0.06] px-1.5 py-0.5 font-mono text-ink-roast text-xs">
									https://reimbursex.maheshs.tech/api/mcp
								</code>
							</li>
							<li>
								<strong className="font-medium text-ink-roast">Discovery Card:</strong>{" "}
								<a
									className="text-signal-orange underline underline-offset-4"
									href="/.well-known/mcp.json"
								>
									/.well-known/mcp.json
								</a>
							</li>
							<li>
								<strong className="font-medium text-ink-roast">
									Universal Browser Device Auth (Recommended):
								</strong>{" "}
								<code className="font-mono text-xs">POST /api/mcp/connect/start</code> →
								user signs in at{" "}
								<code className="font-mono text-xs">/mcp/connect?code=...</code> → agent
								polls{" "}
								<code className="font-mono text-xs">GET /api/mcp/connect/poll</code>
							</li>
							<li>
								<strong className="font-medium text-ink-roast">
									OAuth 2.1 Discovery:
								</strong>{" "}
								<a
									className="text-signal-orange underline underline-offset-4"
									href="/.well-known/oauth-protected-resource"
								>
									/.well-known/oauth-protected-resource
								</a>{" "}
								(opens <code className="font-mono text-xs">/mcp/authorize</code> in
								browser)
							</li>
							<li>
								<strong className="font-medium text-ink-roast">
									Public REST API v1:
								</strong>{" "}
								<code className="font-mono text-xs">GET /api/v1/reports</code> (Bearer{" "}
								<code className="font-mono text-xs">rx_live_...</code>)
							</li>
							<li>
								<strong className="font-medium text-ink-roast">Header:</strong>{" "}
								<code className="font-mono text-xs">
									Authorization: Bearer &lt;your_mcp_token&gt;
								</code>
							</li>
						</ul>
						<pre className="mt-4 overflow-x-auto rounded-[16px] bg-primary/[0.05] p-5 font-mono text-ink-roast text-xs">
							{`curl -X POST https://reimbursex.maheshs.tech/api/mcp \\
  -H "Authorization: Bearer <your_mcp_token>" \\
  -H "Content-Type: application/json" \\
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'`}
						</pre>
					</section>

					<section className="space-y-5">
						<h2 className="font-medium text-[33px] text-ink-roast leading-[1.2]">
							Available MCP Tools (13)
						</h2>
						<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
							{MCP_TOOLS.map((tool) => (
								<div
									className="rounded-[16px] bg-white p-5 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]"
									key={tool.name}
								>
									<code className="font-medium font-mono text-signal-orange text-xs">
										{tool.name}
									</code>
									<p className="mt-2 text-ink-roast/80 text-xs leading-relaxed">
										{tool.desc}
									</p>
								</div>
							))}
						</div>
					</section>
				</FloatingSelectionToolbar>

				<section className="flex flex-wrap gap-6 text-sm">
					<Link
						className="font-medium text-signal-orange underline underline-offset-4 hover:text-ink-roast"
						href="/auth"
					>
						Get Your MCP Token in Workspace
					</Link>
					<a
						className="font-medium text-signal-orange underline underline-offset-4 hover:text-ink-roast"
						href="/llms.txt"
					>
						View /llms.txt
					</a>
					<Link
						className="font-medium text-signal-orange underline underline-offset-4 hover:text-ink-roast"
						href="/about"
					>
						About ReimburseX
					</Link>
				</section>
			</main>
			<MarketingFooter />
		</div>
	);
}
