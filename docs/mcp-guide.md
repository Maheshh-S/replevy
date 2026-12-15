# Model Context Protocol (MCP) Guide — Zero AI Inside

> **Connect from your workspace:** open `/mcp` in the app and copy your personal MCP URL.

Replevy is built on a **"Zero AI Inside"** architecture: the application contains **zero LLM SDKs and zero AI API keys**. All natural-language reasoning, receipt reading, categorization, and policy math run on **the user's own AI subscription** (Claude, ChatGPT, Cursor, or Antigravity) via **Streamable HTTP MCP**.

---

## How It Works

![Zero AI Inside MCP Flow](./diagrams/mcp-zero-ai-flow.svg)

1. **User Prompts Their AI Client**: e.g. *"I spent ₹2,450 on snacks and workshop handouts for our VVIET x Volopay Fintech session."*
2. **AI Client Reasons Locally/Cloud**: Claude reads the prompt (or uploaded receipt image) using the user's own Claude plan—**₹0 inference cost** to Replevy.
3. **MCP Tool Execution (`/api/mcp`)**: Claude invokes Replevy's Streamable HTTP MCP tools to inspect active cost centers, fetch the user's saved UPI ID, create the report, and submit it.
4. **Live Persistence & Settlement**: The report lands immediately in Neon PostgreSQL and appears in the Replevy dashboard for Chairman/Treasurer approval and UPI QR payout.

---

## Authentication Model

Implemented in [`apps/web/src/server/mcp/auth.ts`](../apps/web/src/server/mcp/auth.ts):

| Mode | Format | Use Case |
| :--- | :--- | :--- |
| **Personal HMAC Bearer Token** | `Authorization: Bearer rx_<payload>.<sig>` or `?token=rx_...` | Scoped to a logged-in user's `userId` and active `organizationId`, signed with `BETTER_AUTH_SECRET` using HMAC-SHA256. Generated on `/mcp`. |

---

## Available MCP Tools (9 Tools)

Implemented in [`apps/web/src/server/mcp/server.ts`](../apps/web/src/server/mcp/server.ts):

| Tool | Access | Description |
| :--- | :--- | :--- |
| `list_cost_centers` | `READ` | Returns active cost centers (e.g., `GDG-HCK`, `VST-STG`) and INR policy rates (`₹12/km`, `₹800/day` meal allowance). |
| `list_bank_accounts` | `READ` | Lists the user's saved Indian UPI IDs and Bank Account / IFSC payout methods. |
| `list_expense_reports` | `READ` | Lists organization expense reports with optional status/owner filters and INR totals. |
| `get_expense_report` | `READ` | Fetches full itemized expenses, dates, and status for a specific report. |
| `create_expense_report` | `WRITE` | Creates a new INR expense report with itemized `RECEIPT`, `TRAVEL`, or `FOOD` entries. |
| `add_expense_to_report` | `WRITE` | Appends an expense item to an existing `DRAFT` or `NEEDS_REVISION` report. |
| `submit_expense_report` | `WRITE` | Submits a `DRAFT` report to `PENDING_APPROVAL` and snapshots banking/UPI details. |
| `review_expense_report` | `ADMIN` | Approves (`ACCEPTED`), requests revision (`NEEDS_REVISION`), rejects (`REJECTED`), or marks paid (`PAID`). |
| `get_spend_analytics` | `ADMIN` | Computes organization spend breakdown in INR (`₹`) by cost center and expense type. |

---

## Connecting Clients

### Claude Desktop / Claude Web (Custom Connector)
1. Open **Claude → Settings → Connectors → Add custom connector**.
2. Paste your personal MCP URL from `/mcp` (token included) — or use the base URL with a Bearer header as below.
3. Click **Add**.

### Cursor / `claude_desktop_config.json`
```json
{
  "mcpServers": {
    "replevy": {
      "url": "https://replevy.maheshs.tech/api/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_TOKEN_FROM_/mcp>"
      }
    }
  }
}
```

### Antigravity (`~/.gemini/antigravity/mcp_config.json`)
```json
{
  "mcpServers": {
    "replevy": {
      "serverUrl": "https://replevy.maheshs.tech/api/mcp",
      "headers": {
        "Authorization": "Bearer <YOUR_TOKEN_FROM_/mcp>"
      }
    }
  }
}
```
