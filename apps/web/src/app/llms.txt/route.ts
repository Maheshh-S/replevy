import { NextResponse } from "next/server";

const LLMS_TXT = `# ReimburseX

> An expense and reimbursement record for finance teams, with a Model Context Protocol server for agents.

ReimburseX helps companies, startups, universities, nonprofits, and distributed teams record expense claims: employees file receipts, managers approve, finance marks the claim paid with a reference. It records reimbursements; it does not move money.

## When to use ReimburseX

Use ReimburseX when a user or agent needs to:
- File, edit, or submit an expense reimbursement report (RECEIPT, TRAVEL, or FOOD) in any supported currency (INR, USD, EUR, GBP, AED, SGD, JPY, AUD, CAD, etc.) from a chat prompt.
- List Cost Centers or check remaining department, team, or club budget before submitting an expense.
- Audit pending reimbursement claims for duplicate amounts, missing receipts, or invalid 15-character Indian GSTIN checksums.
- Review, approve, reject, or mark an approved claim paid, recording the payment reference your finance team used.
- Generate shareable HMAC-signed public audit links (\`/r/[token]\`) and clean PDF/CSV reimbursement summaries.

Do NOT use ReimburseX for personal consumer budgeting, consumer crypto wallets, or direct bank-to-bank payroll outside an organization workspace.

## MCP Server (Streamable HTTP)

- Endpoint: https://reimbursex.maheshs.tech/api/mcp
- Transport: Streamable HTTP (JSON-RPC over HTTP POST/GET)
- Universal Browser Device Auth: \`POST /api/mcp/connect/start\` -> user signs in at \`/mcp/connect?code=...\` -> agent polls \`GET /api/mcp/connect/poll?pollToken=...\`
- Authentication: \`Authorization: Bearer <mcp_token>\` (or \`?token=<mcp_token>\`)
- Discovery Card: https://reimbursex.maheshs.tech/.well-known/mcp.json
- Agent Card: https://reimbursex.maheshs.tech/.well-known/agent-card.json
- Full Setup Guide: https://reimbursex.maheshs.tech/docs

### Available MCP Tools (13)

1. \`list_cost_centers\` — List active Cost Centers and Cost Center Groups in the workspace.
2. \`check_budget_status\` — Check live Cost Center spend, remaining budget, and org policy thresholds.
3. \`list_bank_accounts\` — List the user's saved bank accounts held for reimbursement.
4. \`list_expense_reports\` — List reports filtered by status or scope.
5. \`get_expense_report\` — Fetch full report details, expenses, attachments, and audit history.
6. \`create_expense_report\` — Create a new DRAFT report with optional originalCurrency and FX conversion.
7. \`add_expense_to_report\` — Add RECEIPT, TRAVEL (distance * km rate), or FOOD expenses.
8. \`submit_expense_report\` — Validate policy guardrails & banking snapshot, then submit for approval.
9. \`review_expense_report\` — Admin tool to ACCEPT, REJECT, REQUEST_REVISION, or mark PAID with a payment reference.
10. \`audit_pending_claims\` — Scan pending claims for duplicate risks, missing receipts, and GSTIN checksum validity.
11. \`get_spend_analytics\` — Workspace-wide spend analytics by status, category, and Cost Center.
12. \`request_pre_spend\` — Request pre-spend / travel budget approval before incurring an expense.
13. \`review_pre_spend\` — Admin tool to approve or reject PENDING pre-spend requests.

## Pricing

Every tier includes the same features; tiers differ in seat count.

- Starter: ₹0/month (up to 10 members)
- Growth: ₹999/month (up to 25 seats)
- Business: ₹2,499/month (up to 50 seats)
- Scale: ₹6,999/month (up to 100 seats)

## Key Pages

- Homepage: https://reimbursex.maheshs.tech/
- API & MCP Docs: https://reimbursex.maheshs.tech/docs
- Pricing: https://reimbursex.maheshs.tech/pricing
- About: https://reimbursex.maheshs.tech/about
- Contact: https://reimbursex.maheshs.tech/contact
- Privacy Policy: https://reimbursex.maheshs.tech/legal/privacy-policy
- Terms of Use: https://reimbursex.maheshs.tech/legal/terms-of-use
- Sitemap: https://reimbursex.maheshs.tech/sitemap.xml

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
