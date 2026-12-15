import { NextResponse } from "next/server";

const LLMS_TXT = `# Replevy

> Global multi-currency expense & reimbursement SaaS powered by Streamable HTTP MCP with zero AI inside.

Replevy helps companies, startups, universities, nonprofits, and distributed teams worldwide file expense claims via Claude, Cursor, or ChatGPT, convert 30+ currencies with live ECB/FX rates, enforce Cost Center budgets and duplicate checks, and settle approved claims globally or via instant UPI QR in India.

## When to use Replevy

Use Replevy when a user or agent needs to:
- File, edit, or submit an expense reimbursement report (RECEIPT, TRAVEL, or FOOD) in any supported currency (INR, USD, EUR, GBP, AED, SGD, JPY, AUD, CAD, etc.) from a chat prompt.
- List Cost Centers or check remaining department, team, or club budget before submitting an expense.
- Audit pending reimbursement claims for duplicate amounts, missing receipts, or invalid 15-character Indian GSTIN checksums.
- Review, approve, reject, or settle approved claims via UPI QR, Razorpay, or UTR payout references.
- Generate shareable HMAC-signed public audit links (\`/r/[token]\`) and clean PDF/CSV reimbursement summaries.

Do NOT use Replevy for personal consumer budgeting, consumer crypto wallets, or direct bank-to-bank payroll outside an organization workspace.

## MCP Server (Streamable HTTP)

- Endpoint: https://replevy.in/api/mcp
- Transport: Streamable HTTP (JSON-RPC over HTTP POST/GET)
- Universal Browser Device Auth: \`POST /api/mcp/connect/start\` -> user signs in at \`/mcp/connect?code=...\` -> agent polls \`GET /api/mcp/connect/poll?pollToken=...\`
- Authentication: \`Authorization: Bearer <mcp_token>\` (or \`?token=<mcp_token>\`)
- Discovery Card: https://replevy.in/.well-known/mcp.json
- Agent Card: https://replevy.in/.well-known/agent-card.json
- Full Setup Guide: https://replevy.in/docs

### Available MCP Tools (13)

1. \`list_cost_centers\` — List active Cost Centers and Cost Center Groups in the workspace.
2. \`check_budget_status\` — Check live Cost Center spend, remaining budget, and org policy thresholds.
3. \`list_bank_accounts\` — List the user's saved UPI / Bank payout accounts.
4. \`list_expense_reports\` — List reports filtered by status or scope.
5. \`get_expense_report\` — Fetch full report details, expenses, attachments, and audit history.
6. \`create_expense_report\` — Create a new DRAFT report with optional originalCurrency and FX conversion.
7. \`add_expense_to_report\` — Add RECEIPT, TRAVEL (distance * km rate), or FOOD expenses.
8. \`submit_expense_report\` — Validate policy guardrails & banking snapshot, then submit for approval.
9. \`review_expense_report\` — Admin tool to ACCEPT, REJECT, REQUEST_REVISION, or mark PAID with UTR.
10. \`audit_pending_claims\` — Scan pending claims for duplicate risks, missing receipts, and GSTIN checksum validity.
11. \`get_spend_analytics\` — Workspace-wide spend analytics by status, category, and Cost Center.
12. \`request_pre_spend\` — Request pre-spend / travel budget approval before incurring an expense.
13. \`review_pre_spend\` — Admin tool to approve or reject PENDING pre-spend requests.

## Pricing (Zero AI Markup)

- Campus / Beta: ₹0/month (Up to 10 members, unlimited reports, S3 receipts, UPI QR, \`/api/mcp\`)
- Starter: ₹999/month (Up to 10 seats, Cost Center budget caps, GSTIN & duplicate guard, Slack/Discord webhooks)
- Growth: ₹2,499/month (Up to 25 seats, Domain Auto-Join, UTR & Razorpay tracking, PDFKit & CSV exports)
- Scale: ₹6,999/month (Up to 100 seats, Upstash Redis rate-limited MCP, AES-256-GCM snapshots, priority SLA)

## Key Pages

- Homepage: https://replevy.in/
- API & MCP Docs: https://replevy.in/docs
- Pricing: https://replevy.in/pricing
- About: https://replevy.in/about
- Contact: https://replevy.in/contact
- Privacy Policy: https://replevy.in/legal/privacy-policy
- Terms of Use: https://replevy.in/legal/terms-of-use
- Sitemap: https://replevy.in/sitemap.xml

## Contact

- Email: maheshdotwork@gmail.com
- Location: Mysuru, Karnataka, India
- Source: https://github.com/Maheshh-S/reimbursex
`;

export function GET() {
	return new NextResponse(LLMS_TXT, {
		status: 200,
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "public, max-age=3600",
		},
	});
}
