# Replevy — Append-Only Engineering & Product Ledger (`current.md`)

> **STRICT RULE FOR ALL AGENTS & CONTRIBUTORS:**  
> This file is **APPEND-ONLY**. Never delete, rewrite, or reorder existing entries.  
> After **any** feature, bugfix, schema change, refactor, or deployment change, **append** a new dated entry at the bottom of this file documenting:  
> 1. **What** was implemented & **Why**  
> 2. **How** it was implemented (files created/edited, routes, DB models, tRPC/MCP tools, algorithms, specs, standards)  
> 3. **Decisions & Trade-offs**  
> 4. **Verification** (exact commands run and observed results)

---

## Entry 1 — Foundation: Performance Optimization, Auth Caching & Unpluggable `DEMO_MODE` (`5cfaf5b`)

- **Why**: Local dev startup (`bun run dev`) and route transitions were slow due to redundant UI build steps and uncached session/DB lookups; beta testers also needed a clean demo mode (`demo@maheshs.site`) that can be completely disabled in one env flip for production launch.
- **How Implemented**:
  - **UI Source Transpilation**: Updated `packages/ui/package.json` so `build` runs `echo 'ui transpiled from source'` (keeping `storybook:build` separate), letting Next.js `transpilePackages: ["@reimbursex/ui"]` compile directly without double-bundling.
  - **Next.js Package Optimization**: Enabled `experimental.optimizePackageImports` in `apps/web/next.config.js` for `lucide-react`, `@reimbursex/ui`, `date-fns`, and `recharts`.
  - **Auth Session Caching**: Enabled 5-minute `cookieCache` in `apps/web/src/server/better-auth/server.ts` to eliminate repeated Postgres session round-trips on every page navigation.
  - **Unpluggable `DEMO_MODE` Toggle**: Gated demo credentials, pitch modal (`floating-pitch-widget.tsx`), beta feedback (`beta-feedback-button.tsx`, `api/feedback/route.ts`), demo MCP bypass (`mcp/auth.ts`), and demo banners (`review-pay.tsx`, `marketing-landing.tsx`, `auth-form.tsx`) behind `DEMO_MODE`.
- **Tech / Standards**: Next.js 16 Turbopack, Better Auth `cookieCache`, Turborepo, Runtime Env injection (`PublicEnvScript`).
- **Decisions & Trade-offs**: Chose an explicit `DEMO_MODE` flag over maintaining a separate demo branch so 50–60 beta testers can test on `replevy.maheshs.tech` and production cutover is a single env toggle (`DEMO_MODE=false`).
- **Verification**: `bun run check`, `bun run typecheck`, `bunx turbo run build --filter=@reimbursex/web...`, and `bun run dev` (Ready in `412ms`) all passed.

---

## Entry 2 — Public SEO, AI-Agent Discovery, Policy Guardrails & Auditor MCP (`569a958`)

- **Why**: Unauthenticated visitors and search/AI crawlers previously hit auth redirects on `/` instead of an indexable product page; finance admins also needed duplicate detection, GSTIN validation, bulk transitions, and auditor MCP tools.
- **How Implemented**:
  - **Public SSR Landing & App Dashboard Split**: Moved authenticated dashboard to `apps/web/src/app/(app)/dashboard/page.tsx` and made `apps/web/src/app/page.tsx` render SSR `MarketingLanding` (HTTP 200) for guests/bots while redirecting signed-in users to `/dashboard`.
  - **Public Pages & Discovery Routes**: Added `/about`, `/contact`, `/docs`, `/llms.txt`, `/.well-known/mcp.json`, `robots.ts`, `sitemap.ts`, and `apps/web/src/proxy.ts` (`Accept: text/markdown` content negotiation + agent 404s via `apps/web/src/app/api/agent-md/route.ts`), plus `navigation-progress.tsx` for instant route-transition feedback.
  - **Finance Policy Guardrails**: Added `receiptRequiredAbove`, `enforceBudgetCap`, and `preventSelfApproval` to `packages/db/prisma/schema/settings.prisma` and enforced them in `apps/web/src/server/modules/report/report.service.ts`.
  - **Mod-36 GSTIN & Duplicate Detection**: Implemented `validateIndianGstin` (official Mod-36 weighted checksum), `extractGstinsFromTexts`, and `findPotentialDuplicateReports` in `apps/web/src/server/modules/report/report-guards.ts`.
  - **Bulk Admin Actions & CSV Export**: Added `bulkTransition` in `report.ts` + bulk selection UI in `admin-reports-grid.tsx`, and CSV export in `reporting-header.tsx`.
  - **Auditor MCP Tools**: Added `check_budget_status` and `audit_pending_claims` to `apps/web/src/server/mcp/server.ts`.
- **Decisions & Trade-offs**: Kept `Accept: text/markdown` negotiation in `proxy.ts` + `/api/agent-md` so AI agents get token-efficient Markdown while browsers receive full HTML.
- **Verification**: `bun run check`, `bun run typecheck`, `bun run test` (11/11 tasks), `bunx turbo run build --filter=@reimbursex/web...`, and live `curl` checks against `https://reimbursex.maheshs.tech` passed.

---

## Entry 3 — Global Multi-Currency FX Engine, 7-Language RTL i18n & Shareable Audit Links (`08b01ba`)

- **Why**: Expand Replevy from an India-only INR tool into a universal global SaaS for startups, companies, universities, nonprofits, and distributed teams worldwide.
- **How Implemented**:
  - **Universal Org Schema**: Added `OrgType` (`STARTUP`, `ENTERPRISE`, `COLLEGE_CLUB`, `SCHOOL`, `NGO`, `AGENCY`, `COMMUNITY`, `CUSTOM`), `baseCurrency`, `defaultLocale`, and `countryCode` to `organization.prisma`; added `preferredCurrency` to `settings.prisma`; added `originalAmount`, `originalCurrency`, `fxRate`, and `taxAmount` to `report.prisma` (and synced to Neon Postgres).
  - **Personalized Onboarding**: Created `org-presets.ts` and upgraded `onboarding-create-organization-form.tsx` to configure base currency, locale, and sample Cost Centers per organization type.
  - **Live FX Engine**: Built `fx.service.ts` + `fx.ts` tRPC router with Upstash Redis caching + Frankfurter (ECB) & Open ER API fallback + static fallback, plus `lib/currency.ts`, `currency-amount.tsx`, and multi-currency support in MCP `create_expense_report`.
  - **7-Language i18n + RTL**: Extended `packages/i18n` to 7 locales (`en`, `hi`, `de`, `es`, `fr`, `ja`, `ar` with `dir="rtl"` in `layout.tsx`), `locale-switcher.tsx`, and `/api/locale`.
  - **HMAC-Signed Shareable Audit Links (`/r/[token]`)**: Built `share-token.ts` (HMAC-SHA256 signed expiring tokens) and `apps/web/src/app/r/[token]/page.tsx` for read-only external auditor review, wired into `review-pay.tsx`.
- **Decisions & Trade-offs**: Locked FX conversion rate on the ledger at claim creation/submission time rather than recalculating dynamically at payout so historical financial audits remain immutable.
- **Verification**: `bun run check` (1,136 keys parity across 7 locales), `bun run typecheck`, `bun run test`, and `bunx turbo run build --filter=@reimbursex/web...` passed.

---

## Entry 4 — Interactive Spotlight Product Tour (`e5c9393`)

- **Why**: Give newly onboarded users a clear, non-intrusive, interactive walkthrough of Replevy's core surfaces with Next, Back, Skip, and replay capability.
- **How Implemented**:
  - Created `apps/web/src/components/product-tour.tsx` (`ProductTour` + `ProductTourTriggerButton`) using spotlight bounding-box highlighting on `data-tour` targets (`org-switcher`, `nav-mcp`, `nav-settings`, etc.), keyboard navigation (Arrow keys / Esc), and `localStorage` completion persistence.
  - Wired into `app-sidebar.tsx`, `app-navbar.tsx`, and `apps/web/src/app/(app)/layout.tsx`.
- **Decisions & Trade-offs**: Built a lightweight zero-dependency spotlight overlay instead of adding a heavy third-party tour library to keep client bundle size minimal.
- **Verification**: `bun run check`, `bun run typecheck`, and `bunx turbo run build --filter=@reimbursex/web...` passed.

---

## Entry 5 — Technical, GEO & Agentic SEO Hardening (`89eee10`)

- **Why**: Align Replevy with `ai-seo`, `seo-technical`, `seo-schema`, `seo-geo`, and `seo-agentic` guidelines so search engines and AI assistants (ChatGPT, Claude, Perplexity, Google AI Overviews) cite accurate pricing, currencies, languages, and MCP capabilities.
- **How Implemented**:
  - **Deliberate Crawler Groups**: Updated `apps/web/src/app/robots.ts` with explicit rules for `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `GPTBot`, `ClaudeBot`, and `Google-Extended`, allowing `/.well-known/`.
  - **Fact Consistency & Discovery**: Synced `llms.txt/route.ts`, `api/agent-md/route.ts`, `.well-known/mcp.json/route.ts`, `layout.tsx`, and `page.tsx` to accurate global positioning and pricing (`₹0`, `₹999`, `₹2,499`, `₹6,999`).
  - **A2A Agent Card**: Added `apps/web/src/app/.well-known/agent-card.json/route.ts`.
  - **JSON-LD `@graph` & FAQ**: Added `WebSite`, `SoftwareApplication`, `Organization` (7 languages), and `FAQPage` JSON-LD + visible FAQ section in `apps/web/src/components/marketing-landing.tsx`.
  - **Security Headers**: Added `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and `Permissions-Policy` in `apps/web/next.config.js`.
- **Verification**: `bun run check`, `bun run typecheck`, and `bunx turbo run build --filter=@reimbursex/web...` passed.

---

## Entry 6 — SaaS Master Roadmap Execution: Phases 2–6 (`bb40b70`)

- **Why**: Execute the full 6-phase SaaS product & engineering roadmap (`docs/saas-master-roadmap.md`) across Programmatic SEO, Policy Rules v2, Accounting Exports, Pre-Spend Approvals, and Developer API/Webhooks v2.
- **How Implemented**:
  - **Phase 2 (Programmatic SEO & Free Tools)**:
    - `apps/web/src/app/tools/gstin-validator/page.tsx` (15-char Mod-36 checksum, 37-state/UT decoder, PAN extractor, `WebApplication` JSON-LD).
    - `apps/web/src/app/tools/fx-expense-calculator/page.tsx` (multi-currency converter, `WebApplication` JSON-LD).
    - `apps/web/src/app/compare/[slug]/page.tsx` (`replevy-vs-expensify`, `replevy-vs-zoho-expense` with `FAQPage` JSON-LD).
    - `apps/web/src/app/solutions/[slug]/page.tsx` (`startups`, `universities`, `nonprofits`, `remote-teams`).
    - Updated `robots.ts`, `sitemap.ts`, `proxy.ts`, and added `apps/web/src/app/api/seo/indexnow/route.ts` (optional `INDEXNOW_KEY` ping).
  - **Phase 3 (Policy Rules Engine v2 & ChatOps)**:
    - Added `autoApproveBelow`, `multiLevelAbove`, and `categoryCaps` (`RECEIPT`/`TRAVEL`/`FOOD`) in `packages/db/prisma/schema/settings.prisma`, `apps/web/src/server/api/routers/settings.ts`, and `apps/web/src/server/modules/report/report.service.ts` (auto-approval below threshold, category cap checks on submit, Owner-only sign-off above `multiLevelAbove`).
    - Added HMAC-SHA256 verified ChatOps endpoint `apps/web/src/app/api/webhooks/slack-action/route.ts` (`x-reimbursex-signature` via `crypto.timingSafeEqual`).
  - **Phase 4 (Accounting Exports)**:
    - Created `apps/web/src/lib/accounting-export.ts` (`buildTallyPrimeXml` for Tally Prime Journal Vouchers and `buildAccountingJournalCsv` for Zoho Books / QuickBooks / Xero) and wired export buttons into `apps/web/src/modules/reporting/components/reporting-header.tsx`.
  - **Phase 5 (Pre-Spend Approvals & MCP Tools #12–13)**:
    - Added `PreSpendRequest` (`PreSpendStatus`) in `packages/db/prisma/schema/prespend.prisma`.
    - Built `apps/web/src/server/api/routers/pre-spend.ts` (`list`, `create`, `review`, `convertToReport` atomically incrementing `Organization.reportCounter`) and UI `apps/web/src/app/(app)/pre-spend/page.tsx` linked in `app-sidebar.tsx`.
    - Added `request_pre_spend` and `review_pre_spend` to `apps/web/src/server/mcp/server.ts` (13 tools total) and updated `.well-known/mcp.json` & `llms.txt`.
  - **Phase 6 (Public API v1 & Outbound Webhooks v2)**:
    - Added `OrgApiKey` and `OrgWebhookEndpoint` in `packages/db/prisma/schema/developer.prisma`.
    - Built `apps/web/src/server/modules/developer/webhook-dispatcher.ts` (`X-Replevy-Signature: sha256=...`) wired into `report.ts` and `pre-spend.ts`.
    - Built SHA-256 Bearer-authenticated REST endpoint `apps/web/src/app/api/v1/reports/route.ts`, `apps/web/src/server/api/routers/developer.ts`, and UI `apps/web/src/app/settings/org/developers/page.tsx` linked in `apps/web/src/modules/settings/lib/routes.ts`.
- **Decisions & Trade-offs**:
  - Kept Server Component comparison/solution pages free of client `buttonVariants()` calls (plain Tailwind utility classes) so Next.js 16 static prerendering succeeds cleanly.
  - Stored SHA-256 hashes of `rx_live_` API keys (`OrgApiKey.keyHash`) and displayed the raw secret once at creation.
- **Verification**:
  - `prisma db push` + `prisma generate`: Synced Neon Postgres (`neondb`) and generated Prisma Client `7.8.0`.
  - `bun run check`: 9/9 packages passed (1,136 i18n keys across 7 locales).
  - `bun run typecheck`: 15/15 tasks passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: 7/7 tasks passed, 59/59 routes compiled.

---

## Entry 7 — 0-to-100 Security Audit, Client-Side CSP, API Hardening & MCP OAuth 2.1 (PKCE)

- **Why**: Close verified security/API gaps across webhooks, MCP signing, REST v1, and client-side CSP, and upgrade MCP onboarding so any AI agent (Claude, ChatGPT, Cursor) can authenticate via a browser OAuth 2.1 consent flow or 1-click deeplink/prompt.
- **How Implemented**:
  - **SSRF Protection (`apps/web/src/server/shared/url-safety.ts`)**: Created `isSafeExternalUrl()` requiring `https:` in production and blocking `localhost`, `.local`, `.internal`, loopback (`127.0.0.0/8`, `::1`), link-local (`169.254.0.0/16`), and private RFC1918 IPv4/IPv6 targets. Enforced at both write-time (`settings.ts`, `developer.ts`) and dispatch-time (`report-guards.ts`, `webhook-dispatcher.ts`).
  - **MCP Signing & Expiry (`apps/web/src/server/mcp/auth.ts`)**: Removed hardcoded dev fallback secret; enforced `BETTER_AUTH_SECRET` presence; added `iat`/`exp` (30-day default) to signed `rx_` tokens and added 5-minute HMAC-signed `rxcode_` OAuth authorization codes.
  - **MCP OAuth 2.1 + PKCE Browser Flow**:
    - `apps/web/src/app/.well-known/oauth-protected-resource/route.ts` (RFC 9728)
    - `apps/web/src/app/.well-known/oauth-authorization-server/route.ts` (RFC 8414)
    - `apps/web/src/app/api/mcp/oauth/register/route.ts` (RFC 7591 Dynamic Client Registration)
    - `apps/web/src/app/mcp/authorize/page.tsx` + `apps/web/src/app/api/mcp/oauth/authorize/route.ts` (Authenticated browser consent UI)
    - `apps/web/src/app/api/mcp/oauth/token/route.ts` (PKCE `S256` verification & Bearer token issuance)
    - Updated `apps/web/src/app/api/mcp/route.ts` to emit `WWW-Authenticate: Bearer resource_metadata=...` on `401` responses.
  - **1-Click `/mcp` Connect Hub (`apps/web/src/modules/mcp/components/mcp-connect-view.tsx`)**: Added **Add to Cursor (1-Click)** (`cursor://anysphere.cursor-deeplink/...`), **Copy 1-Click Agent Prompt**, OAuth 2.1 browser URL display, and all 13 MCP tools (`check_budget_status`, `audit_pending_claims`, `request_pre_spend`, `review_pre_spend`).
  - **ChatOps & REST v1 Hardening**:
    - `apps/web/src/app/api/webhooks/slack-action/route.ts`: Enforced 5-minute `x-reimbursex-timestamp` replay check, Zod payload validation, `owner`/`admin` membership check, `preventSelfApproval`, and `multiLevelAbove` checks.
    - `apps/web/src/app/api/v1/reports/route.ts`: Validated `status` against `z.nativeEnum(ReportStatus)`, added Upstash rate limiting (`checkMcpRateLimit`), and standardized JSON error responses.
  - **Client-Side Security (`apps/web/next.config.js`, `apps/web/src/app/api/attachments/[id]/route.ts`)**: Added `Content-Security-Policy-Report-Only` in `next.config.js` and `X-Content-Type-Options: nosniff` + `Content-Security-Policy: default-src 'none'; img-src 'self'; sandbox` on inline attachment previews.
- **Decisions & Trade-offs**:
  - Shipped `Content-Security-Policy-Report-Only` before enforcing `Content-Security-Policy` to prevent breaking third-party embeds (e.g., Google Drive pitch modal) while capturing violations.
  - Kept `?token=` compatibility alongside OAuth 2.1 Bearer tokens so existing Claude/Cursor configs continue working without disruption.
- **Verification**:
  - `bun run check`: 9/9 packages passed (1,136 i18n keys across 7 locales).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed (all routes compiled cleanly).

---

## Entry 8 — Feature-by-Feature UI/UX, Internal Linking & Policy Controls Iteration

- **Why**: Iterate across every customer-facing and admin-facing feature to ensure complete UI parity, internal SEO linking, and smooth end-to-end workflows.
- **How Implemented**:
  - **Public Landing & Docs (`marketing-landing.tsx`, `apps/web/src/app/docs/page.tsx`)**: Added Docs & Free Tools links in `MarketingNavbar`, added footer internal links to `/tools/gstin-validator`, `/tools/fx-expense-calculator`, `/compare/replevy-vs-expensify`, and `/solutions/startups`, and updated `/docs` to document all 13 MCP tools, OAuth 2.1 browser authorization, and `GET /api/v1/reports`.
  - **Pre-Spend KPIs & Filtering (`apps/web/src/app/(app)/pre-spend/page.tsx`)**: Added summary KPI cards (`Pending Review`, `Approved & Ready`, `Converted to Claims`), status filter buttons (`ALL`, `PENDING`, `APPROVED`, `CONVERTED`, `REJECTED`), and a `View Report` link for converted requests.
  - **Policy Rules Engine v2 UI (`apps/web/src/modules/settings/components/org/policy-guardrails-card.tsx`)**: Added UI controls for `autoApproveBelow`, `multiLevelAbove` (Owner sign-off threshold), and per-category caps (`RECEIPT`, `TRAVEL`, `FOOD`) wired to `settings.updatePolicies`.
  - **Developer Settings UX (`apps/web/src/app/settings/org/developers/page.tsx`)**: Added Active/Paused status badge and live `Switch` toggle (`developer.toggleWebhook`) per webhook endpoint plus a 1-click Copy cURL quick-start block for `GET /api/v1/reports`.
- **Verification**:
  - `bun run check`: 9/9 packages passed (`1136 keys across 7 locales`).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.

---

## Entry 9 — User Language & Currency Settings, Member Removal & MCP Prompt Security Fix

- **Why**:
  1. Remove the Bearer token leak from the 1-click copyable MCP prompt and Cursor deeplink (`mcp-connect-view.tsx`).
  2. Give every user a clear UI in `/settings/user/general` (and mobile navbar) to change their **Platform Language** (7 languages incl. Arabic RTL) and **Preferred Currency** (`INR`, `USD`, `EUR`, `GBP`, `AED`, `SGD`, `JPY`, `AUD`, `CAD`).
  3. Enable organization admins/owners to **remove members** from an organization cleanly with audit logging.
- **How Implemented**:
  - **MCP OAuth-Only 1-Click Prompt & Cursor Deeplink (`apps/web/src/modules/mcp/components/mcp-connect-view.tsx`)**: Removed `bearerToken` from `universalSetupPrompt` and `cursorDeepLink`; both now point strictly to the OAuth 2.1 endpoint (`https://replevy.maheshs.tech/api/mcp`) so agents open the browser consent page (`/mcp/authorize`) instead of embedding secret tokens in chat prompts or deeplink URLs.
  - **User Language & Preferred Currency (`apps/web/src/lib/currency.ts`, `apps/web/src/server/api/routers/preferences.ts`, `apps/web/src/modules/settings/components/user/general-content.tsx`, `app-navbar.tsx`)**:
    - Exported `SUPPORTED_CURRENCIES` from `lib/currency.ts`.
    - Added `preferences.getDisplay` and `preferences.updateDisplay` in `preferences.ts`.
    - Added `LanguageAndCurrencySection` in `general-content.tsx` (syncs `/api/locale` cookie + DB `preferences.locale` + `preferences.preferredCurrency` + `router.refresh()`).
    - Made `LocaleSwitcher` visible on mobile as well in `app-navbar.tsx`.
  - **Remove Organization Member (`apps/web/src/server/api/routers/membership.ts`, `apps/web/src/modules/settings/components/org/update-member.tsx`)**:
    - Added `membership.remove` (`membershipProcedure`) blocking self-removal and owner removal, deleting the `Member` row and writing a `member.removed` `AuditEvent`.
    - Added 2-step **Remove Member → Confirm Remove** button inside `UpdateMemberSheet`.
- **Verification**:
  - `bun run check`: 9/9 packages passed (`1136 keys across 7 locales`).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.

---

## Entry 10 — Route-Aware End-to-End Interactive Product Guide (`ProductTour` v2)

- **Why**: Fix broken spotlight positioning, collapsed/hidden sidebar targets, mobile incompatibility, and passive-only steps, and make the guide automatically explain each new route a user visits across both `(app)` and `/settings/*`.
- **How Implemented**:
  - **Route-Aware Guide Engine (`apps/web/src/components/product-tour.tsx`)**:
    - Tracks visited routes in `localStorage` (`replevy_seen_routes_v2`) and supports global opt-out (`replevy_tour_muted_v2`) plus `?tour=1` and navbar `Tour` replay (`START_TOUR_EVENT`).
    - Automatically launches contextual guidance whenever a user visits a new route (`/dashboard`, `/reports`, `/pre-spend`, `/mcp`, `/admin/reports`, `/admin/reporting`, `/settings/user/general`, `/settings/org/members`, `/settings/org/allowances`, `/settings/org/cost-units`, `/settings/org/developers`).
    - Automatically expands the desktop sidebar via `[data-sidebar="trigger"]` if collapsed on a sidebar step, waits via `requestAnimationFrame` + `ResizeObserver` after `scrollIntoView` for pixel-accurate spotlight tracking, measures real popover dimensions (`cardRef`), docks to the **right** of left-sidebar items with directional carets (`◀` / `▲` / `▼`), and includes direct **"Open Feature →"** action buttons.
    - Made `ProductTourTriggerButton` visible on mobile (`inline-flex` with `hidden sm:inline` label).
  - **Sidebar & Settings Layout Wiring (`app-sidebar.tsx`, `apps/web/src/app/settings/layout.tsx`)**: Added `nav-reports` and `nav-prespend` `data-tour` anchors and mounted `<ProductTour />` in `/settings/layout.tsx`.
- **Verification**:
  - `bun run check`: 9/9 packages passed (`1136 keys across 7 locales`).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.

---

## Entry 11 — 4-Quadrant Spotlight Highlighting, Full 7-Language Translation & Live FX Currency Conversion

- **Why**:
  1. Fix missing target selectors and dim-overlay overlap in `ProductTour` so every route step visibly spotlights the exact element being explained.
  2. Replace English placeholder strings in `hi.json`, `de.json`, `es.json`, `fr.json`, `ja.json`, and `ar.json` so switching language translates every UI string cleanly.
  3. Convert every displayed monetary figure dynamically into the user's selected `preferredCurrency` using live ECB/FX rates.
- **How Implemented**:
  - **4-Quadrant Spotlight Cutout & Route Anchors (`apps/web/src/components/product-tour.tsx`, `pre-spend/page.tsx`, `mcp-connect-view.tsx`, `policy-guardrails-card.tsx`, `developers/page.tsx`)**: Added explicit `data-tour` / `data-slot` selectors for every route step (`/reports`, `/pre-spend`, `/mcp`, `/admin/reports`, `/admin/reporting`, `/settings/*`) and replaced the single `box-shadow` with 4 explicit backdrop scrim panels framing the highlighted target plus a pulsing primary ring.
  - **Complete 7-Language Translation (`packages/i18n/scripts/translate-locales.ts`, `packages/i18n/messages/*.json`)**: Added missing keys for `preSpend`, `connectAi`, and `productTour` in `en.json`, translated all 730 unique strings (1,144 keys) across `hi`, `de`, `es`, `fr`, `ja`, and `ar` while preserving `{icu}` placeholders, and wired `next-intl` translators into `app-sidebar.tsx` and `product-tour.tsx`.
  - **Live Global FX Conversion (`apps/web/src/server/api/routers/fx.ts`, `apps/web/src/components/currency-provider.tsx`, `apps/web/src/components/currency-amount.tsx`, `apps/web/src/app/layout.tsx`)**:
    - Added `fx.rates` (`publicProcedure`) backed by `getExchangeRate()` (Upstash Redis -> Frankfurter/ECB -> Open ER API).
    - Mounted `CurrencyProvider` (`useCurrency()`) in `layout.tsx` reading `preferences.getDisplay` and `fx.rates`.
    - Updated `CurrencyAmount`, `dashboard-report-list.tsx`, `dashboard-stats.tsx`, `report-expenses.tsx`, `review-details.tsx`, `review-expenses.tsx`, `review-insights.tsx`, and `pre-spend/page.tsx` to convert and format amounts live in the user's `preferredCurrency`.
- **Verification**:
  - `bun run check`: 9/9 packages passed (`1144 keys across 7 locales`).
  - `bun run typecheck`: 15/15 tasks passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.
  - Committed locally (not pushed, per user instruction).

---

## Entry 12 — Universal Browser Device-Authorization MCP Flow & Demo Workspace Feature Seeding

- **Why**:
  1. Replace the Cursor-only `cursor://` deeplink on `/mcp` with an agent-agnostic **Universal Browser Device-Authorization** flow so any AI agent (Claude, Cursor, ChatGPT, Antigravity, or CLI) can initiate pairing, send the user to their browser to sign in and approve workspace access, and receive an encrypted one-time HMAC-SHA256 bearer token without exposing secrets in chat.
  2. Populate all 5 organizations owned by `demo@maheshs.site` with non-empty Pre-Spend requests, Policy Guardrails v2 settings, sample Developer API keys & webhooks, and a USD→INR foreign-currency expense.
- **How Implemented**:
  - **Prisma Pairing Model (`packages/db/prisma/schema/developer.prisma`)**: Added `McpConnectStatus` (`PENDING`, `AUTHORIZED`, `CONSUMED`) and `McpConnectSession` (`pairCode`, `pollTokenHash`, `userId`, `organizationId`, `encryptedToken`, `expiresAt`). Pushed schema to Neon and regenerated Prisma Client 7.8.0.
  - **Device-Auth API & Browser Consent (`apps/web/src/app/api/mcp/connect/start/route.ts`, `approve/route.ts`, `poll/route.ts`, `apps/web/src/app/mcp/connect/page.tsx`, `consent-client.tsx`)**:
    - `POST /api/mcp/connect/start`: Rate-limited via Upstash Redis (`checkMcpRateLimit`), cleans expired sessions, issues `RX-XXXX-XXXX` `pairCode` + SHA-256-hashed `pollToken` (5-min TTL) and returns `connectUrl` and `pollUrl`.
    - `/mcp/connect`: Server-rendered consent page with session check, workspace selector, and `McpConnectConsentClient` approval action.
    - `POST /api/mcp/connect/approve`: Verifies Better Auth session and org membership, mints `createMcpToken()`, encrypts it with AES-256-GCM (`@/lib/banking/cryptic`), and marks the session `AUTHORIZED`.
    - `GET /api/mcp/connect/poll`: Atomically claims `AUTHORIZED -> CONSUMED` via `updateMany`, decrypts the token once, and returns `{ status: "authorized", endpoint, accessToken, organizationName }`.
  - **MCP UI & Docs (`apps/web/src/modules/mcp/components/mcp-connect-view.tsx`, `apps/web/src/app/docs/page.tsx`, `apps/web/src/app/llms.txt/route.ts`)**: Removed `cursorDeepLink`, updated the 1-click prompt to use `/api/mcp/connect/start` → `/mcp/connect` → `/api/mcp/connect/poll`, and documented the flow in `/docs` and `/llms.txt`.
  - **Demo Feature Seeding (`packages/db/prisma/seed-demo-features.ts`)**: Idempotently seeded all 5 `demo@maheshs.site` organizations (`vistara-club`, `reimbursex-india`, `vistara-vviet`, `gravviety-vviet`, `gdgoc-vviet`) with Policy Guardrails v2 (`Settings`), 3 `PreSpendRequest` rows (`PENDING`, `APPROVED`, `CONVERTED`), sample `OrgApiKey` + `OrgWebhookEndpoint`, and a `$49.00 USD` (`₹4,140.50` @ `84.50`) expense.
- **Verification**:
  - `bun run check`: 9/9 tasks passed (Biome + i18n parity 1144 keys across 7 locales).
  - `bun run typecheck`: 15/15 tasks passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: 7/7 tasks passed cleanly.
  - Committed locally (not pushed, per user instruction).

---

## Entry 13 — Engineering P0: brand rename to Replevy, hydration fix, demo-credential removal, a11y and motion fixes

- **Why**: Pre-launch P0 work order from the design/discovery audit (Unslop baseline ~52/100 + discovery inventory): public demo credentials on production, a live React #418 hydration crash on `/admin/reports`, deprecated brand name, unnamed icon buttons, missing reduced-motion support, missing loading states, and the CTO's locked decisions D1–D6 (demo-auth removal, compare-slug 301s, `replevy.in` cutover for `metadataBase`/`llms.txt`, package scope deferred, CHANGELOG history preserved).
- **How Implemented**:
  - **Rollback point**: tag `pre-engineering-p0-20260226`; branch `engineering-p0-20260226` (all work committed locally on it, not pushed).
  - **Part A (`f83e1f0`)**: Removed public demo credentials + countdown from `auth-form.tsx`, `marketing-landing.tsx`; removed the "Public Demo URL" tab + `demoMcpUrl` prop from the MCP page; gated `FloatingPitchWidget` off all app surfaces via `usePathname()` prefixes (marketing only now); added a global `@media (prefers-reduced-motion: reduce)` block in `globals.css` (biome-ignore-wrapped) plus `<MotionConfig reducedMotion="user">` in `providers.tsx`; added `aria-label` (translated, 7 locales) to the admin grid pagination chevrons; added Skeleton `loading.tsx` for `/reports`, `/pre-spend`, `/settings`; locked `/DESIGN.md` (Duna-derived system: Linen/Espresso ink, pill buttons, hairline elevation, six-status ramp).
  - **W1 hydration fix (`6d0fbc7`)**: Root cause of React #418 on `/admin/reports` — date-fns local-TZ `format()` inside server-rendered table cells (`create-columns.tsx`), server UTC vs client IST text mismatch. Interim fix: `<time suppressHydrationWarning>` wrappers on `createdAt`/`lastUpdatedAt` cells; user-TZ display is a flagged follow-up (date-fns v4 + no `@date-fns/tz` installed; no installs allowed this pass).
  - **W2 rename (`87234b0`)**: `Reimburse[xX]` → `Replevy` across 154 content files (431 → 142-file diff incl. renames): UI strings, metadata/OG, email templates + sender name, legal copy, i18n (all 7 locales, parity kept), test names, docs, seed strings; asset files renamed via `git mv` (`replevy-logo-woodmark.png`, `Replevy-icon-*.svg`, …); `compare` slugs → `replevy-vs-*`; browser title template → Replevy. Protected (kept + flagged): `@reimbursex/*` package scope (D5), Stripe metadata keys `reimbursex_tier/_seats/_org/_trial` (functional contract), `x-reimbursex-*` Slack webhook headers (contract with Slack app config), `github.com/Maheshh-S/reimbursex` links (real repo URL), seed slug `reimbursex-india` + seed webhook URL (existing demo DB data).
  - **W3 (`6cffa03`)**: D1 — removed the `?token=demo` demo-auth path (`DEMO_EMAIL` constant + branch) from `server/mcp/auth.ts`; D2 — 301 redirects added in `next.config.js` for the two old compare slugs. D3/D4 rode in the rename commit: `metadataBase` fallback → `https://replevy.in`, `llms.txt` URLs → `replevy.in` (verified display-only strings). D6 — CHANGELOG history untouched; top note added.
  - **W4 docs (no commit — `CLAUDE.md`, `CONTEXT.md`, `CHANGELOG.md`, `docs/adr`, `docs/billing-runbook.md`, `docs/mcp-guide.md`, `README.md` partially are gitignored by design)**: corrected the stale "duplicate review UI" claim (canonical = `modules/review`; no duplicate in local main); CHANGELOG rename note; `CONTEXT.md` + ADR-0003 tiers → Starter/Growth/Business/Scale; `docs/mcp-guide.md` + `README.md` demo-token/credentials mentions removed.
- **Trade-offs**: `suppressHydrationWarning` is an interim for the hydration fix — UTC-fixed server formatting + user-TZ display is the real fix; doc files being gitignored means W4 edits are local-only; marketing tier copy on `marketing-landing.tsx` still shows the old tier names — deferred to the design restyle step per the DESIGN.md lock.
- **Verification**:
  - `turbo run typecheck`: 15/15 tasks passed (after every commit).
  - `turbo run check` (Biome + i18n parity): 9/9 tasks passed (1 pre-existing warning: `review-attachments.tsx` noImgElement, on base commit).
  - `turbo run test`: 11/11 tasks passed.
  - `bun run build` (web): compiled + 68/68 static pages, 7/7 tasks passed (network needed for Google Fonts — environmental).
  - Rename verify grep (excluding `@reimbursex`, protected functional identifiers, CHANGELOG history): 3 matches, all intentional 301-redirect sources in `next.config.js`.
  - `git status` clean; working tree committed on `engineering-p0-20260226`, not pushed.

---

## Entry 14 — Pattern build: 6 approved patterns from the 21st Dev review

- **Why**: Prompt 9's review locked 6 patterns (chart anatomy + horizontal bars, AND-only filter chips, per-column range filters, budget progress bars, mobile stacked pricing, cmdk palette). This pass built the components and wired what real data supports.
- **How Implemented** (branch `pattern-build-20260215`, tag `pre-pattern-build-20260215`):
  - **P1 charts (`6e26138`)**: `apps/web/src/components/charts/` — `ChartCard` (Paper card, title + mono meta slot, legend dots, 200ms entrance), `HorizontalBarChart` (div-based, single Ink series on muted track, focusable self-describing rows, mono values right, no pie), `SpendTrendChart` (recharts line: Ink series, dashed muted grid, Geist Mono 12px ticks, Paper+hairline tooltip, keyboard inspection via Tab + arrow keys with aria-live announcements, sr-safe). Wired on `/admin/reporting`: killed the live `var(--color-violet-600)` line in `reporting-reports-timeline.tsx` (now `var(--foreground)`) and the `text-violet-600` highlight in `reporting-by-cost-unit.tsx`, and added a top-5 HorizontalBarChart to by-cost-unit.
  - **P2+P3 filters (`b5d2d05`)**: `FilterChipBuilder` (surface-2 chips, hairline, remove buttons with translated aria-labels, add-filter popover, clear-all; AND-only; label strings via props = package stays translation-free) and `RangeFilter` (min/max, Geist Mono tabular 48px inputs with currency prefix from the caller's provider, Ink focus). Stories pending; component APIs ready.
  - **P4 budget (`0af5f4f`)**: `BudgetProgressBar` — Ink fill on muted track, dashed cap target line, over-budget callout row (Madder text on hairline, never a red bar), "used of cap" always in mono, role=progressbar with valuenow/max, logical properties (RTL-safe). Story added (under/at/over cap).
  - **P5 pricing (`459863c`)**: `PricingStack` — mobile (<640px, `sm:hidden`) stacked ruled cards (2px Ink top rule), Ink band header for the highlighted tier, `details` feature accordion, full-width ≥48px CTA pill; desktop ruled grid unchanged (`hidden sm:grid`).
  - **P6 palette (`0ec3b1d`)**: `cmdk@1.1.1` (the single new dependency; bun tempdir sandbox needed TMPDIR override) + `CommandPalette` in `apps/web/src/components/command-palette/` mounted in `(app)/layout.tsx` with `isAdmin` from the existing role check. Global Cmd/Ctrl+K; groups "Navigation" + "Admin actions" (admin-gated, sentence case, existing sidebar i18n keys reused); report-ID query (or open-report context) adds "Open report #{id} to review" — navigation only, no destructive one-shot; footer mono keycap hints; `Command.Empty` with hint; i18n keys added to all 7 locales (`modules.commandPalette.*`).
- **Trade-offs / deferrals**: member dashboard has no spend-trend/breakdown tRPC endpoint (dashboard router is stats-only) — dashboard chart wiring deferred until that aggregation exists; `/admin/reports` chip-builder integration deferred (needs label-resolution plumbing over TanStack columnFilters); BudgetProgressBar data wiring deferred (`reporting.byCostUnit` response lacks `budgetLimit`; needs a select change); palette admin "decision pre-highlight" simplified to navigation-only (no destructive one-shot).
- **Verification**: typecheck 15/15 · check 9/9 (i18n parity intact, 1 pre-existing warning) · test 11/11 · Storybook build clean · anti-slop grep 0 hits in new code (remaining `tracking-tight` hits are pre-existing display text ≥24px, allowed).

---

## Entry 15 — Modernization batch + server pass unblocking the pattern wirings

- **Why**: Prompt 10's audit left 3 medium findings (hardcoded i18n string, physical margins breaking RTL, one `<img>` under a Biome project), and Prompt 9b deferred 4 data wirings behind two server gaps.
- **How Implemented** (branch `modernization-20260215`, tag `pre-modernization-20260215`):
  - **C1 (`45fe9a5`)**: `signUpError` key added to all 7 locales; `auth-form.tsx` toast now `t("signUpError")`. Verify: hardcoded-string grep → 0; parity intact.
  - **C2 (`60be223`)**: physical → logical properties across 39 files: `ml-N`→`ms-N`, `mr-N`→`me-N`, `ml-auto/me-auto`, `text-left`→`text-start`, `text-right`→`text-end`. Verify: post-grep 0 in apps/web + packages/ui.
  - **C3 (`52ec83a`)**: the last `<img>` (`review-attachments.tsx` preview dialog) → `next/image` with `fill` + `unoptimized` (same-origin API route), `eslint-disable` comment removed. Verify: `<img` grep → 0; noImgElement gone.
  - **C4 (`1225a96`)**: server pass — (a) `dashboard.myCostUnitBreakdown` (orgProcedure, member-scoped via ownerId): raw-SQL top-5 expense sums per cost unit joined with `cost_unit.budgetLimit::float8`; (b) `reporting.byCostUnit` rows now carry `budgetLimit` (nullable) — `matchingReports` select joins it, `Bucket` carries it, other breakdowns (`byStatus`/`byMember`/`byExpenseType`) map `null` (additive DTO change). Member trend needed NO new endpoint: `dashboard.submittedStats` was already member-scoped (`ownerId`) and returns a filled month/day series. Currency note: totals stay in the org ledger currency; display conversion is the client CurrencyProvider's job (app-wide convention), so the response carries no currency field — deviation from the work-order shape, documented.
  - **C5 (`3051c49`)**: `DashboardSpendInsights` mounted on `/dashboard` between stats and the report list — ChartCard trend (6 months, `submittedStats` month granularity) + ChartCard top-5 breakdown (HorizontalBarChart) + ChartCard budget bars (BudgetProgressBar for breakdown rows with `budgetLimit !== null`); i18n keys `modules.dashboard.spendInsights.*` ×7 locales; empty state "No spend to chart yet · Start a report". `CostUnitBudgets` panel wired into `/settings/org/cost-units` via `reporting.byCostUnit` (admin matches the page's CRUD) — only capped units render bars.
  - **C6: DEFERRED to 10c** per the work order's stop rule — wiring FilterChipBuilder + RangeFilter into `/reports` and `/admin/reports` requires columnFilters↔nuqs serialization, translated label resolution across four typed filter shapes (multiselect arrays, ranges, dates), and value-editor option plumbing on two query paths; shipping a partial integration into the money-critical admin list was the explicitly forbidden outcome. Components + stories are ready; only plumbing remains.
- **Verification**: typecheck 15/15 · check 9/9 (parity intact) · test 11/11 · web production build clean · anti-slop grep 0 hits in new code · tree clean.

---

## Entry 16 — Filter chips wired into /reports and /admin/reports (closes 10b Commit 6)

- **Why**: Prompt 10b deferred the FilterChipBuilder/RangeFilter surface wiring; this pass closed it for both list surfaces with the URL as the single filter source of truth.
- **How Implemented** (branch `filter-wiring-20260215`, tag `pre-filter-wiring-20260215`):
  - **Shared**: `apps/web/src/components/filters/app-filter-chips.tsx` — `AppFilterChips` composes the 9b FilterChipBuilder with per-field value editors (status/cost-unit/owner checkbox+radio lists, native date inputs for created-range), translated chip labels (`Status: {values}` etc.) and the × accessible name via FilterChipBuilder's `removeAnnouncement`. i18n keys `modules.filters.*` added to all 7 locales.
  - **/reports (`b700a7b`)**: `reports-list.tsx` owns `useQueryStates({status: array, costUnit: array, from, to})`; `columnFilters` are **derived** from the URL (no write-back loop); `onColumnFiltersChange` and the no-results "clear filters" route through `applyColumnFilters` → URL patch → page reset. Chips render in `ReportsListHeader`; the old FilterMenu trigger + FilterList zinc panel were removed from this surface (shared components untouched). Old filter UI removed on this page: FilterMenu + FilterList usages in reports-list-header.
  - **/admin/reports (`d78db44`)**: same pattern in `admin-reports-grid.tsx` with the admin field set (+ Owner as a radio editor fed by `reportFilters.options` owners). **Bulk-select decision: CLEARED on filter change** — selected rows may leave the filtered view and a stale bulk action on invisible money rows is the worse failure (`setRowSelection({})` in `applyColumnFilters` and in the chip `onPatch`).
  - **Bundle fix (`1ec03d7`)**: `Object.values(ReportStatus)` in a client component dragged the Prisma runtime into the browser chunk (`node:module` Turbopack error at build) — replaced with the literal status list, per the documented note in `lib/report-transitions.ts`.
- **Field scope honestly reduced**: the member/admin server contract (`report.query.ts`) supports status/costUnit/owner/tag/createdAt/lastUpdatedAt — **Amount and Expense-type filters are NOT in the server contract**, so they were not wired (client-only filtering would show wrong totals under `manualFiltering`). RangeFilter therefore remains wired nowhere yet; extending the server union is the 10d follow-up (one schema union + repository where-clause per field).
- **Verification**: typecheck 15/15 · check 9/9 (parity intact) · test 11/11 · web production build clean (after the Prisma-runtime fix) · anti-slop grep 0 hits in new code · tree clean.

---

## Entry 17 — Amount range + Type filters: server union extension and full wiring (closes the filter loop)

- **Why**: 10c scoped Amount + Type behind a server-union extension. This pass added it and wired RangeFilter + the Type chip on both list surfaces.
- **How Implemented** (branch `amount-type-filters-20260215`, tag `pre-amount-type-filters-20260215`):
  - **Server (`e0262ca`)**: `report.query.ts` — union extended with `amount` (between, own `amountRangeValueSchema`: both bounds optional, ints, min≤max — min-only/max-only/exact all valid, unlike `tag`'s strict range) and `type` (in, `ExpenseType[]`). Compile semantics: **amount compiles to a no-op** — the displayed amount is the SUM of a report's expenses, which Prisma `where` cannot express (no HAVING), so `extractAmountRange` (new pure export) pulls the bounds and `report.service.list` resolves matching report ids via `reportRepository.sumInRangeIds` (raw SQL `HAVING COALESCE(SUM(amount),0) BETWEEN …`, LEFT JOIN so zero-expense reports match low bounds) and ANDs `{ id: { in: ids } }` into the where — the filter matches the number the table displays. **type compiles to `expenses: { some: { type: { in } } } }`** (report has ≥1 matching expense — the accepted semantic). Tests added to `report.query.test.ts`: extract (min-only/max-only/exact/AND-intersect/absent) + compile (no-op, expenses.some).
  - **Client (`5e06544`)**: URL params `amountMin`/`amountMax` (strings, empty = unset) + `type` (csv) on both surfaces; query builders append the amount/type rules to the base columnFilters-derived rules; `AppFilterChips` gained Amount (embeds the 9b RangeFilter, ₹ prefix, mono inputs) and Type editors (checkbox list) + `Amount: {range}` / `Type: {values}` chips (range via `formatMoney`, mono bdi). Admin: `AdminFilterRule` union extended; selection still clears on filter change.
- **Trade-offs**: amount bounds are integers in major units (matches Decimal(12,2) display); exact match = min=max; zero-expense reports match only low/zero bounds (COALESCE semantics, documented).
- **Verification**: typecheck 15/15 · check 9/9 (parity ×7 locales for `fieldAmount`/`chipAmount`/`fieldType`/`chipType`) · test 11/11 · web production build clean · anti-slop grep 0 hits · tree clean.

---

## Entry 18 — Accessibility fixes from the Prompt 11 audit

- **Why**: The Prompt 11 audit (manual browser + code pass; Lighthouse CLI unavailable) found 6 high, 7 medium and 4 low findings on the public and app surfaces.
- **How Implemented** (branch `a11y-fixes-20260215`, tag `pre-a11y-fixes-20260215`):
  - **C1 (`2e8b725`)**: `components/skip-link.tsx` (first focusable element, `href="#main"`, `common.skipToContent` ×7 locales) mounted in the root layout; `app/not-found.tsx` (Bone panel, `FileXIcon`, `notFound.*` ×7) replaces the default Next 404; `<main id="main">` is the target everywhere — the `(app)` layout now owns the landmark and the four module mains inside it (dashboard/reporting/admin/review content) were demoted to `<div>`; every other `<main>` got the id; marketing landing, pricing, accept-invitation and mcp/authorize gained their `<main>`.
  - **C2 (`369b468`)**: `/pricing` opens with an `<h1>`; landing's "How it works" gained the `<h2>` its h3 cards were missing; `/pricing` title no longer doubles the brand; default/landing titles are product-first ("Replevy — Expense reimbursement for finance teams"); per-route metadata added on dashboard, reports, report detail, admin list, admin review, admin reporting, MCP, pre-spend (new layout), settings root and the three settings groups, plus a developers layout.
  - **C3 (`54be061`)**: `AppFilterChips` announces active chips through a visually hidden `role="status" aria-live="polite"` region (`modules.filters.activeSummary` ×7); the admin reports count and the member pagination indicator are `role="status" aria-live="polite"`.
  - **C4 (`6737600`)**: `TableHead`/`GridHead` default to `scope="col"`; the hand-written expense tables (member detail, admin review) set `scope` on every header cell; the four data tables carry a translated `aria-label` (`common.table.*` ×7).
  - **C5 (`c565fa1`)**: marketing roots declare `lang="en"` — the marketing copy is English and not yet routed through the message catalogue, so under an Arabic session the page no longer misdeclares `lang="ar"` (WCAG 3.1.1). Full i18n routing of marketing copy remains a separate translation track.
  - **C6 (`c0fa70f`)**: React Query devtools render in development only; reporting's `slate-*` text/borders become DESIGN.md roles; `/auth` heading is the page's purpose (sr-only h1 "Sign in to Replevy" ×7, wordmark a label); walkthrough pill dismiss target 20px → 24px.
- **Verification**: typecheck 15/15 · check 9/9 (parity 1190 keys / 7 locales) · test 11/11 after every commit · web production build clean · rendered HTML confirms skip link first, `main#main`, landing h1→h2→h3, `/pricing` h1 + deduped title, styled 404 ("Page not found"), `lang="en"` on marketing roots · anti-slop grep clean on new lines (display `tracking-tight` headings allowed; a pre-existing `shadow-xs` on the reporting tooltip line left as-is).
- **Not covered / deferred**: gated screens verified at code level only (no signup against the production DB); `/settings/admin/*`, `/settings/billing/[organizationId]` and `/settings/org/developers` page roots still lack a `<main>` (admin-only surfaces); the 404 page keeps the default document title (metadata cannot be exported from `not-found.tsx`); runtime keyboard/focus-ring verification of dialogs and the command palette still needs a staging database.

---

## Entry 19 — Final design pass: marketing hero rebuild, copy purge, re-audit and re-score

- **Why**: the audit (aggregate 52/100) found the marketing surface worst at 68 — the hero was never rebuilt to the Prompt 7 direction (centred stack, Badge eyebrow, "runs on Claude" framing), customer copy still claimed settlement and carried engineering jargon, the 11b a11y items were deferred, and a re-audit after Prompts 8–11b showed the remaining AI tells (violet in ten places, a violet/sky gradient, uppercase tracked labels, sparkles, floating pitch pill, 18-hue cost-unit palette).
- **How Implemented** (branch `final-design-pass-20260215`, tag `pre-final-design-pass-20260215`):
  - **C1 (`354bb86`) — marketing hero**: `components/marketing-hero.tsx` (new) renders the locked asymmetric split at max-w-1200px — headline cols 1–5, the code-built reports Table cols 6–12 using the `@reimbursex/ui` primitives (2px Ink top rule, hairline rows, `StatusBadge` from Prompt 8, Geist Mono amounts right-aligned in a `bdi`). Headline is product-first ("The reimbursement record your finance team trusts."), one 200ms `fade-in` entrance, no Badge eyebrow, no "on Claude", no pointer-reactive motion. Pricing tiers become Starter/Growth/Business/Scale with customer-language features, `font-mono tabular-nums` prices; the highlighted tier gets an Ink band header and no "Popular" badge / shadow. FAQ now answers the truth — "Your team moves the money; Replevy records the reference". Structured data (WebSite/SoftwareApplication/Organization/FAQPage) follows the new name, tiers and copy.
  - **C2 (`af3a5ba`) — marketing copy purge**: removed from customer copy across landing/pricing/about/contact/welcome/compare/solutions/tools and the JSON-LD: UPI-QR/UTR/Razorpay settlement claims, AES-256-GCM/HMAC/S3 internals, Upstash/Redis/PDFKit/Hono/tRPC names and "Streamable HTTP MCP" phrasing. The homepage `page.tsx` description was missed in the first pass and fixed in the follow-up; `docs` stays technical by design. about/contact/solutions/compare/tools rewritten in the customer's language ("Replevy keeps the reimbursement record; your team moves the money"). Marketing h1s drop to the DESIGN.md display voice (400 weight, tight tracking).
  - **C3 (`08c2bdd`) — deferred 11b items**: `<main id="main">` added to the platform-admin orgs list, the org detail page, the billing hand-off (`settings/billing/[organizationId]`) and the developer API page; `not-found.tsx` declares `<title>Page not found | Replevy</title>` (Next cannot export metadata from that file; React 19 hoists the element); README documents the `ulimit -n 4096` the macOS dev watcher needs (Watchpack EMFILE).
  - **C4 (`3d1128f`) — remaining tells from the re-audit**: ten violet usages across dashboard stats/view-all, create-report icon, reporting highlight + legend dot, report header/activity icons, settings back link, member avatar and reports tag become DESIGN.md roles (foreground, muted-foreground, chart-1). `mcp-connect-view.tsx` loses its violet→sky gradient card, category chips become surface-2 with the label carrying the meaning (no hue per permission), the sparkle icon and uppercase step cards go; `/auth`, the onboarding divider, the share view and the MCP consent field label are sentence case; `/pre-spend` swaps its uppercase button row for the `SegmentedControl` primitive and drops `request_pre_spend` from customer copy.
  - **C5 (`b71a462`) — closing the rest**: `floating-pitch-widget.tsx` deleted (DESIGN.md §9 — floating pitch pills are deleted, not restyled; the trail was on every marketing screen). `lib/colors/cost-units.ts` becomes a neutral ink ramp — the 18 `CostUnitColor` enum keys are stored and keep their names, only what they draw with changed; cost-unit status dots use the status ramp (accepted/revision) instead of green/orange; the cost-unit picker and table cells drop `text-slate-800`/`slate-*`/`font-semibold`; auth submit button's sparkle becomes an arrow; the home page metadata description finally loses the old MCP copy.
- **Quantified**: `space-x/y` sweep — 160 instances across 68 files (incl. the `-space-x-2` avatar-group overlap, which must stay negative), **0 sit on flex/grid parents** so the locked scope converted none (all block parents where `space-*` is the correct utility); reported, not churned. Chart token remap from Prompt 8 already covers `chart-1..5`; a systematic "no ring = no shadow" pass across 23 deferred components is still flagged for a later pass.
- **Verification**: `turbo run typecheck` 15/15 · `turbo run check` 9/9 (i18n parity 1190 keys ×7) · `turbo run test` 11/11 after every commit · `bun run build` web clean (68 pages, 301 route list) · anti-slop greps: violet/purple 0 in app UI (3 remaining are `CostUnitColor.PURPLE` DB enum values in seed presets), gradients 0, animate-pulse 0 (only a comment), uppercase 1 (the GSTIN input's `uppercase` class — an input mask, not a label) · browser-verified production build: hero asymmetric split with the reports table, pricing (4 ruled tiers, Ink band on Growth), auth (no demo creds, no sparkle) and the branded 404 ("Page not found" title) · **remaining known tell**: the marketing page still shows the floating "Product Walkthrough" pill only if the widget file is restored — no; the walkthrough component (`product-tour.tsx`) still renders on app screens, mounted in settings; flagged for a follow-up.



---

## Entry 20 — Duna style reference implementation: tokens, light-only, hairlines, pill controls

- **Why**: the Duna style reference (tokens CSS, Tailwind v4 `@theme`, tokens JSON and component notes) was supplied as the target look. The app already carried the locked DESIGN.md warm palette, but still shipped the Duna reference's raw token set only indirectly: no named palette/type/radius/shape tokens, a leftover `.dark` block (Duna is light-only), 6–12px legacy radii on inputs and cards, drop shadows across `packages/ui` and `apps/web`, a dark theme toggle, and ~250 legacy `slate`/`zinc`/`emerald`/`red`/`amber`/`blue`/`indigo` classes plus `font-semibold`/`font-bold` headings.
- **How Implemented** (working tree, uncommitted — branch `final-design-pass-20260215`):
  - **Tokens — `packages/ui/src/styles/tokens.css`**: added a Duna `@theme` block with the raw palette (`aubergine-ink`, `espresso`, `warm-ash`, `graphite`, `stone`, `onyx`, `smoke`, `charcoal`, `paper-white`, `linen`, `bone`, `mist`), the type scale (`--text-micro` … `--text-display` with `--line-height` / `--letter-spacing` modifiers, e.g. display 72px / 1 / −4.32px), named radii (`--radius-cards: 16px`, `--radius-images: 24px`, `--radius-inputs: 8px`, `--radius-buttons: 999px`, `--radius-badges: 999px`, `--radius-large-buttons: 60px`), `--shadow-subtle` (1px inset ring) and `--container-page: 1200px`. Removed the `.dark` block.
  - **Tokens — `apps/web/src/styles/globals.css`**: radius scale realigned to Duna (xs 4px, sm/md/lg 8px, xl/2xl 16px, 3xl 24px, 4xl 40px), additive semantic colours (`foreground-muted`, `foreground-faint`, `success`, `warning`, `info`), `.dark` block deleted (light theme only, DESIGN.md §2/§12), both `container` utilities moved to `max-w-page` (1200px).
  - **UI primitives (`packages/ui`)**: Input/Textarea/Select/NativeSelect/Combobox/RangeFilter now use the Duna Input Field recipe — Mist `#eeeeee` fill, 8px radius, 1px Stone border, focus is a border/ring colour shift to Espresso with no glow, invalid = Madder; Button stays a pill with the Espresso primary, outer sizes raised to the 40px touch target (default h-10 px-5, lg h-11 px-6) and a new `hero` size (60px `rounded-large-buttons` large pill) used by the marketing hero CTA, outline = 1px Stone hairline on transparent; Card = 16px `rounded-cards`, 24px padding, `shadow-subtle` inset hairline; Badge = 11px pill on `surface-2`; Dialog/AlertDialog/Sheet = 16px cards with Bone footers; DropdownMenu/Popover/Combobox = 8px Paper panels with hairline ring and no drop shadow; Tooltip = Paper + hairline (was Ink); checkbox/switch/radio/tabs/kbd/table/data-grid use Stone hairlines, `kbd` is Geist Mono, chart tooltip is Paper + `shadow-subtle`; **every drop-shadow utility removed** (only `shadow-subtle`, the 2px segmented-control rule and 1px sidebar ring remain).
  - **App sweep (131 files changed)**: 48 files mapped legacy colour classes to DESIGN/Duna roles — `slate-*`/`zinc-*` → foreground/muted/border/surface tokens, `emerald`/`green` → accepted, `yellow`/`amber` → pending, `orange` → revision, `red` → destructive, `blue`/`indigo` → info/ink; `font-semibold`/`font-bold` → `font-medium` (weight ceiling 500); marketing headings on the Duna type scale (`text-heading`, `text-heading-lg`, `text-display`, `text-subheading`; hero is 32 → 44 → 72px); landing header becomes the flat wordmark (the "R" tile removed — DESIGN.md wordmark rule) and the marketing nav is a 64px white bar with no border; hand-written table headers sit on Bone (`bg-surface-2`); raw inputs/selects on the tools, developers, pre-spend, MCP and settings pages plus the filter-chip date inputs and locale switcher use the Input Field recipe; budget bars/chart palettes move to the neutral `chart-1..5` ramp; report status icons and dots use the six-token status ramp with PAID as Espresso ink; role dots are monochrome (label carries the meaning).
  - **Brand surface**: `apps/web/public/assets/replevy-logo.svg` was still the legacy tile + "ReimburseX" wordmark with amber accent and zinc-900 — rebuilt as the flat `Replevy` wordmark in Aubergine Ink (the dark variant as white); the auth screens and the legal document header drop the `ReplevyIcon`/`ReplevyLogo` images and set the wordmark in type (DESIGN.md §1: no pictogram, no tile, no sparkles); favicon SVG fills recolor zinc/amber to Espresso/Stone, and the metadata declares the light icon only (no `prefers-color-scheme: dark` icon — Duna is light-only).
  - **Light-only**: deleted `apps/web/src/components/theme-toggle.tsx` and its `AppNavbar` usage; `Providers` no longer wraps `next-themes`; Sonner pins `theme="light"`; all `dark:` variants removed from source.
- **Reference items deliberately not taken (locked DESIGN.md wins)**: GT America is represented by Inter (DESIGN.md §3 — no license; the Duna ref names Inter as the substitute), the watercolor sunset hero and asterisk wordmark stay overridden by the locked product-preview hero and flat wordmark (DESIGN.md §1/§7), and Duna's spacing tokens are not duplicated because Tailwind's 4px base unit and numeric scale already are Duna's 4–80/128/140/240 scale (noted in `tokens.css`). Tailwind prunes unused theme variables from emitted CSS; the source values live in `tokens.css`.
- **Trade-offs**: changing `--radius-md` to 8px and `--radius-xl` to 16px globally brings every existing `rounded-md`/`rounded-xl` surface onto the Duna language without renaming every class; button default height rises from 32px to 40px (touch-target rule) and could make dense toolbars looser; `chart-1..5` now makes the by-member breakdown a neutral ramp (one accent per chart, no hue per slice).
- **Verification**: `bun run typecheck` 15/15 · `bun run check` 9/9 (i18n parity 1190 keys × 7) · `bun run test` 11/11 (65 files, 650 tests) · `bun run build` 7/7 packages clean (first run failed offline on the Google Fonts fetch for Inter/Geist Mono; rerun with network succeeded) · emitted CSS checked for `.rounded-cards`, `.rounded-inputs`, `.rounded-large-buttons`, `.rounded-badges`, `.bg-mist`, `.text-heading-lg`, `.text-display`, `.text-subheading`, `.max-w-page`, `.shadow-subtle` and variables `--text-display: 72px`, `--radius-cards: 16px`, `--color-mist: #eee`, `--container-page: 1200px` · source greps: legacy chroma/neutral classes 0, `font-(semibold|bold|extrabold|black)` 0, drop-shadow utilities 0, `dark:` variants 0, `oklch` 0, theme-toggle refs 0, `uppercase` 1 (the GSTIN input mask, documented in Entry 19).

---

## Entry 21 — Design Direction v2: recon + reference study (no code rebuild)

- **Why**: user verdict on the Duna-locked design ("completely AI slop"); mandate to rebuild from the 3 primary references (Origin, Jeton, Atlas) with Duna demoted to background treatment only. This entry covers recon/study/proposal only — no application code changed.
- **What changed**: new `/DESIGN-DIRECTION-v2.md` (3,303 words) superseding DESIGN.md where they conflict: Newsreader display serif (300, italic-mixed) + Inter UI + Geist Mono uppercase metadata voice; hybrid canvases (Origin Obsidian `#0f1011` dark marketing, Jeton Signal Orange `#f73b20` pricing/light-marketing primary, Atlas Sapphire `#001391` share/onboarding, Duna Linen app kept); three named gradients only; medium motion (900ms hero reveals, scroll stagger, `borderTurn`); per-screen direction for 12 archetypes; migration order (tokens/fonts → landing → pricing+auth → dashboard → reports → admin → pre-spend+settings → onboarding+share+mcp → motion polish). DESIGN.md §2.1 semantic roles, §6 status ramp, §7 money rules, §10 a11y, §1 truth-copy kept verbatim. Honest 3D finding: no literal 3D/WebGL in any reference (Jeton particle-brain + Origin tilted device + Atlas floating-card are imagery); depth via tiles/glass/photo/hairlines — no fabricated 3D planned.
- **Recon (Phase A)**: dev server repaired (`bun install --force` fixed corrupt `.bun` store; deleted stale `tsconfig.tsbuildinfo` in db/i18n/logger/encryption so `tsc --build` re-emitted `dist/`), then Playwright screenshots `/tmp/recon-{home,pricing,auth,about,contact}.png`. Findings: computed font is system-ui stack (Inter var not resolving), h1 72px/400 LH 72px tracking −4.32px `#1b0624` on `#f7f7f5`; uniform Linen+Paper hairline cards + Espresso pill on every public screen; no imagery, gradients, dark sections, or mono-label voice; motion = single 200ms `animate-in` hero. `/dashboard` redirects to `/auth` (no usable seed login — `demo@maheshs.site` only, no password), so gated screens are code/token-level recon. Auth renders email/password + magic-link locally despite Microsoft-only spec — flagged, not changed.
- **Verification**: all 4 Refero references fetched in full via crawl4ai (Origin/Jeton/Atlas/Duna token tables extracted above in the session report); Playwright test nav to example.com OK; dev server `GET / 200` after repair; `DESIGN-DIRECTION-v2.md` created at repo root (untracked), `bun.lock`/package.json untouched by the forced reinstall, no push, no env/scope/DNS changes.
- **Open decisions for user**: (1) Newsreader vs Playfair display serif; (2) Signal Orange as marketing primary; (3) dark-at-launch scope; (4) atmospheric photography sourcing; (5) Arabic display fallback (Inter, Newsreader is Latin-only).

---

## Entry 22 — Landing rebuild against DESIGN-DIRECTION-v2 (Prompt #1)

- **Why**: first execution prompt under v2. User locked the 5 open decisions (Newsreader 300 display, Signal Orange `#f73b20` marketing primary / Espresso app-only, dark-at-launch: landing Obsidian + share/onboarding Void, 2 Unsplash photos, Arabic display = Inter fallback) and granted complete design freedom ("Mahesh user said to do it — I did it" additions quoted per change below). Precondition: dirty tree (132 files) committed as `23955e3` "chore: pre-v2 baseline".
- **How implemented** (`feat(landing)` commit, landing only — `/pricing` untouched via a new preview block; shared `PricingSection` export unchanged):
  - **Hero** (`marketing-hero.tsx`): Obsidian `#0f1011` canvas, asymmetric 5/7 split, Newsreader 300 `clamp(2.9rem,7.5vw,6rem)` LH 0.95 with italic stress on *"reimbursement"*, 900ms word-rise stagger (80ms/word), white pill CTA (Origin shadow token only), Geist Mono uppercase trust line linking `/legal/privacy-policy`, chrome-dark `linear-gradient(135deg, rgb(43,43,44), rgb(19,19,19))` panel (30px radius) behind the code-built reports table restyled dark via scoped overrides (shared primitives untouched except additive `StatusBadge tone="on-dark"` in `packages/ui`). Atmospheric photo (Unsplash `AtjJfgkrqaE`, Engin Akyurt) at 20% under an image-to-void fade. <bdi dir="ltr"> on mono amounts/IDs; <h1 dir="ltr"> keeps English word order under RTL while the grid mirrors.
  - **Below fold** (`marketing-landing.tsx`): How-it-works rebuilt as three Origin chroma tiles (Iris `#847dff` featured with `borderTurn` outline animation, Orchid `#dd90d8`, Periwinkle `#90b8f0`; near-black text for AA) with mono `01/02/03`; two varied feature sections (banking snapshot left-text/right-visual on chrome panel; audit trail right-text/left-visual) replacing the repeated trust-strip grid; pricing **preview** (tier name + 1-line + price, Growth in Signal Orange, `See pricing` → `/pricing`); FAQ as hairline `<details>` accordion with Newsreader 24px questions; closing CTA band on Obsidian with second Unsplash photo (`ZfRMc1_RUuA`, Vita Leonis) at 15% and the one Orange pill bookend; Abyss footer with mono tagline. Nav gained additive `tone="on-dark"` (glass Obsidian, white Sign-in pill); all other marketing pages keep the default light nav. `LocaleSwitcher` gained additive `tone` prop.
  - **Tokens/fonts**: Newsreader via `next/font/google` (`--font-newsreader`, root layout — loaded globally, used only on landing); additive v2 colors in `globals.css` (`--obsidian`, `--abyss`, `--silver`, `--cloud`, `--ash-text`, `--signal-orange(-ink)`, `--iris-gleam`, `--orchid-bloom`, `--periwinkle`, `--cyan-signal(-ink)`, `--linen-blush`) + `font-display-serif` utility + `word-rise`/`border-turn`/`scroll-reveal` keyframes with explicit reduced-motion overrides. Photos self-hosted at `apps/web/public/images/hero-atmosphere{,-2}.jpg` (172K/115K), served via `next/image`.
- **Trade-offs**: `/welcome` renders the same `MarketingLanding` component, so it inherits the rebuild (same page, intended). Table inside the hero scrolls horizontally at <640px (pre-existing primitive behaviour). English headline under `dir=rtl` keeps DOM order; only visual mirroring applies.
- **Verification**: `turbo run typecheck` 15/15 · `turbo run check` 9/9 (Biome clean after fixing sorted-classes, noImgElement→next/image, aria-label-on-div) · `turbo run test` 11/11 (650 tests) · `bun run build` 7/7. Playwright screenshots `/tmp/recon-v2-{hero,belowfold,mobile,rtl,reduced-motion,full}.png`: computed h1 Newsreader 300/90px/LH 85.5px, section bg `rgb(15,16,17)`, CTA white-on-Obsidian (fixed an initial white-on-white merge bug via `cn()`), mobile stacks, RTL mirrors with `NEXT_LOCALE=ar` (html dir=rtl lang=ar, landing wrapper lang=en kept), reduced-motion emulation = opacity 1 + ~0s durations. Anti-slop grep: banned copy 0 in landing files, purple/violet 0 in new code, gradients = chrome-dark panels + photo fades only, uppercase = mono metadata only, shadows = Origin token only.

---

## Entry 23 — Landing direction correction: dark → light (Prompt #1b, v2b)

- **Why**: Prompt #1's Obsidian-dark landing was a wrong direction call; user corrected to LIGHT everywhere (Jeton white + Signal Orange). Mahesh granted complete freedom (on-hold list unchanged: no package rename/env/deploy/DNS/push).
- **How implemented** (one commit with the v2b doc update):
  - **`/DESIGN-DIRECTION-v2.md` → v2b**: header note ("direction corrected to LIGHT; prior v2 dark retired"); §3 canvases = white/Linen/Bone + washes (`#fdedea`, `#f5ffbb`, `#e7dcdb`), dark tokens marked retired; Signal Orange = THE marketing primary, Sapphire retired; §4 light layouts, chrome panels removed; §5 motion vocabulary kept, dark treatments removed; §7 light-only backgrounds (photo-to-white fade ≤15%); §9.1 landing + §9.11/9.12 share/onboarding rewritten light; §11 dark-at-launch resolved "no".
  - **Hero** (`marketing-hero.tsx`): white canvas, Ink Newsreader 300 (96px verified), Signal Orange pill CTA (white text), trust line in `#6b5f71` (Stone `#898683` measured 3.62:1 — fails AA at 10px, so muted token used; deviation documented), product visual on `#fdedea` warm-wash card with default light `StatusBadge` (no `tone="on-dark"`, no chrome gradient, scoped dark overrides removed), photo at 15% fading to white. Word-rise/reduced-motion/RTL (`dir="ltr"` h1) unchanged.
  - **Below fold** (`marketing-landing.tsx`): chroma tiles on white with Ink text (verified: Iris 5.79:1, Orchid 8.25:1, Periwinkle 9.38:1; white-on-Iris 3.30:1 rejected), `borderTurn` recolored to Ink outline; feature panels light (`#fdedea` banking card, white audit card); pricing preview on white (Growth `#f73b20` large serif passes AA-large; small link uses ink step `#c9260e` 5.57:1); FAQ Ink on white; CTA band = solid Signal Orange with white headline + white pill (orange-ink text); light footer; nav new `tone="on-light"` (white blur20 + Orange Sign-in) — default nav untouched for other pages, retired `on-dark` nav branch removed. `hero-atmosphere-2.jpg` deleted (dark-CTA-only asset); `StatusBadge tone="on-dark"` API kept unused per prompt.
- **Contrast honesty**: white on `#f73b20` = 3.75:1 (AA-large pass, AA-normal fail) — kept per locked direction (Jeton's own treatment), flagged with `--signal-orange-ink` (5.57:1) alternative ready; CTA-band body text inherits the same ratio at small sizes.
- **Verification**: typecheck 15/15 · check 9/9 · test 11/11 (650) · build 7/7 (`.turbo` grew to 3.4G — cadence resumes next prompt: build only at milestones after asking). Screenshots `/tmp/recon-v2b-{hero,belowfold,mobile,rtl,reduced-motion}.png`; computed: section `rgb(255,255,255)`, CTA `rgb(247,59,32)`/white, Newsreader 300/96px. Greps: banned copy 0; purple/violet/chrome-dark/Obsidian/Abyss/Void classes 0 in landing files; gradients = photo-to-white fade only; uppercase = mono metadata only.

---

## Entry 24 — Pricing + auth rebuilds against v2b (Prompt #2, two commits)

- **Why**: Prompt #2 scope — `/pricing` (Jeton) and `/auth/*` (Duna Linen), landing untouched except a shared-footer extraction. Two commits: `d763df6` feat(pricing), then feat(auth) below.
- **Pricing** (`apps/web/src/app/pricing/page.tsx`, `PricingSection` in `marketing-landing.tsx`): white canvas, `tone="on-light"` nav, left-aligned Newsreader 300 72px H1 "Pricing that scales with your *team*" (computed verified), Inter subhead, Geist Mono trust line in `#6b5f71` ("Every tier, same features · Only seat count changes" — truthful, no unverified trial/no-card claims). Four flat 16px cards (responsive grid, mobile stacks, CTA height 44px verified): Growth = `#fdedea` tint + 2px Signal Orange border + orange name/CTA, **no Popular badge** (grep 0); others white/hairline + outline CTA. Tier names/prices Newsreader (₹ glyph verified rendering), seats mono-labels, features hairline rows. New pricing FAQ accordion (4 truthful items, landing pattern) — no FAQ existed on `/pricing` before; freedom exercised per Mahesh's grant. Shared `MarketingFooter` extracted from landing and reused (landing markup unchanged). Old mobile `PricingStack` removed (responsive grid replaces it). RTL verified: tier x-order flips 1178→302, prices `<bdi dir="ltr">`.
- **Auth** (`auth-layout/content/form/magic-link-confirm/magic-link-sent`): Linen canvas (`bg-background`, computed `rgb(247,247,245)`), wordmark `<p>` + visible H1 "Sign in to Replevy" (existing i18n `heading` key, now visible instead of sr-only; subtitle element removed as redundant), Paper panel 16px/24px padding, visible labels + 48px Bone inputs (`rounded-[6px] bg-secondary`, auth-only `focus-visible:ring-2` — verified 1px Espresso ring from shared primitive, bumped to 2px on auth fields only; buttons keep primitive 2px outline), Espresso pill submit (computed `rgb(22,15,12)`) labelled "Sign in" (signup: "Create account"), sentence-case divider in `#6b5f71` (Stone 3.62:1 rejected for 13px text), magic-link demoted to Ink-underline text submit (no separate request route exists — `/auth/magic-link` is the token-confirm landing; inline request flow preserved untouched, B2 adapted accordingly), legal fine print Geist Mono uppercase 10px/`#6b5f71` with Ink-underline links. Confirm + sent pages: same panel family, sent `<p>` title promoted to visible `<h1>` (kept translated "Please check your inbox"), confirm gained a "Go back" text link. No Microsoft OAuth button exists in current auth UI (nothing to restyle; pre-existing spec discrepancy unchanged). No demo creds (grep 0), tabs raised to 40px targets.
- **Preserved**: Better Auth flow, magic-link pipeline (GET-token confirm semantics incl. hidden params), legal-acceptance hook, routes, skip link, `main#main`, i18n parity (no key changes; new visible labels reuse existing keys/literals already hardcoded in this form), RTL (Arabic H1 via existing translation verified).
- **Verification**: gates once at end — typecheck 15/15 · check 9/9 · test 11/11 (650) · build 7/7. Screenshots `/tmp/recon-v2b-{pricing,pricing-mobile,pricing-rtl,auth,auth-sent,auth-confirm,auth-rtl,auth-reduced}.png`; computed: pricing H1 Newsreader 300/72px, auth main Linen, submit Espresso, focus ring present. Greps: purple/violet 0, "Popular" 0, demo 0, uppercase mono-only, Orange on marketing surfaces only (auth stays Espresso).

---

## Entry 25 — Dashboard + reports rebuilds against v2b (Prompt #3, three commits)

- **Why**: Prompt #3 — member app surfaces `/dashboard`, `/reports`, `/reports/[id]` on Duna Linen + Espresso, preserving Prompt 8/9b/10c/10d primitives (verified present: StatusBadge, Stepper in `@reimbursex/ui`, SpendTrendChart/HorizontalBarChart/BudgetProgressBar/ChartCard, filter chips + range filter, audit timeline). Commits: `24688a2` chore(i18n) keys ×7 (amount.label, pagination prev/next, dashboard emptyAction, attachments.remove; parity 1195; amount key initially anchored into admin.columns by script error — caught by typecheck, moved to reports.columns in this commit), `3eb3b7a` feat(dashboard), then feat(reports) below.
- **Dashboard**: H1 (existing `header.title` key) + Geist Mono date meta added above stats (breadcrumb nav unchanged, Espresso "New Report" already in navbar). Created/Accepted blocks → Bone stat cards (label 13px muted, Geist Mono 3xl tabular figures in `<bdi>`, delta line kept; Separator removed). Legacy 14-day chart + SpendTrend both recolored to Cyan ink step (`--color-cyan-signal-ink` — `#00b3dd` is ~2.5:1 on white, below graphical floor; deviation from literal hex, per v2 §9.4 ink-step rule) via chart config / stroke / bar fill. Horizontal bars Espresso→cyan-ink. Recent reports: pageSize 10→5, hand-rolled table replaced with ui Table (terrazzo 2px top rule from primitive), mono eyebrow headers, ID mono `<bdi>`, cost-unit mono tag, default `StatusBadge` (hand-rolled status span deleted), amount Geist Mono right-aligned `<bdi>`, mobile card list (<640px), empty state gained Espresso "Start your first report" pill (new i18n key). Insights/budget sections already met spec (6-month trend, top-5 breakdown, capped-only bars, empty states) — untouched except chart color.
- **Reports list**: converted TanStack `<List>` to a real `<table>` (ui Table, terrazzo grammar, sticky Bone header via primitive): mono eyebrow headers (Geist Mono uppercase 10px/+0.08em in `#6b5f71`) with accessible sort buttons + `aria-sort` on sortable columns (status/tag/title/createdAt/lastUpdatedAt via existing server-sort fields); grouped rows replicated as colSpan rows (toggle+icon+label, logic copied from DataListGroupHeader); new Amount column (Geist Mono tabular right-aligned `<bdi>`, `columns.amount.label`); status icon cell → `StatusBadge` pill; tag/created/last-updated → mono `<bdi>`; cost-unit Badge mono; title Ink underline-offset link (stretched-row convention preserved); owner column omitted on member list (options empty); ID/Owner `hideOnMobile`. H1 "Reports" + mono `{totalCount} reports` meta + Espresso New report pill added above the preserved filter-chip header (quick-filter buttons, DisplayOptions, chips, range filter, URL persistence, AND logic, bulk-select clearing all untouched). Pagination: mono indicator in `<bdi>`, prev/next `aria-label`s from new keys, chevrons RTL-flip (`rtl:-scale-x-100`). Both empty states preserved as built. Mobile: column-collapse + horizontal scroll — full card-list duplication deferred (deviation noted).
- **Report detail**: header status → ui `StatusBadge` primitive (local tinted `HeaderStatusBadge` cva deleted); subtitle → Geist Mono 12px muted meta with `<bdi>` date; total amount anchor added (Geist Mono 4xl tabular `<bdi>` from existing financialSummary query, skeleton/error states); 6-node lifecycle `Stepper` integrated under header (status-order steps, PAID terminal at index 5, horizontal scroll wrapper mobile) + hairline divider — primitive existed unused, no admin actions added; Submit action now renders only in DRAFT/NEEDS_REVISION (presence = state signal; mutation/dialog unchanged). Expenses: terrazzo top rule + Bone header, mono eyebrow th, mono-tag type Badge, mono `<bdi>` dates/amounts, mono total row, row hover, mobile card list + mono total. Attachments: Bone cards (grid 2-col desktop), mono filename/size captions, always-visible download, delete → Madder "Remove" text button gated to DRAFT/NEEDS_REVISION via byId status (new i18n key). Audit trail moved to right rail under details (below on mobile), EventMeta/EventDate → Geist Mono; rich timeline + comment field preserved (not flattened to a mono list — deviation noted).
- **Screenshots**: authenticated captures impossible without violating the Neon rule (dev DB is cloud Neon; no seeded credentials in `seed-demo-features.ts` beyond `demo@maheshs.site`) — `/dashboard` 307→`/auth` verified live (`/tmp/recon-v2b3-gated-redirect.png`), everything else code-verified + typechecked. Mahesh's full-freedom grant applies; on-hold list untouched, nothing pushed.
- **Verification**: gates once at end — typecheck 15/15 (after i18n dist rebuild for new keys) · check 9/9 (incl. parity 1195) · test 11/11 (650) · build 7/7. Greps: purple/violet 0, Signal Orange 0 in app modules, Newsreader/`font-display-serif` 0 in dashboard/reports/report modules, uppercase only Geist Mono metadata.

---

## Entry 26 — Admin screens + seeded retro-captures (Prompt #4, four commits)

- **Why**: Prompt #4 — `/admin/reports`, `/admin/reports/[id]`, `/admin/reporting` + member-list mobile addendum. Preflight found Neon already seeded (24 users, 5 orgs, all six statuses, demo chairman present), so per Mahesh's approval the seed script was NOT re-run (`--reset` avoided); existing seeded logins used for live verification. Agent decisions under Mahesh's standing instruction are flagged inline below.
- **Admin list** (`96d6344`): Grid-based table already had terrazzo grammar — restyled in place: mono eyebrow headers (sort buttons with chevrons, plain label when unsortable), selection column (44px targets, select-all-visible, hidden <640px), Amount column (mono `<bdi>`), StatusBadge cells (hand-rolled status spans deleted), mono `<bdi>` tag/dates, cost-unit mono tag. H1 "Reports" + "Reviewing as <org>" mono meta from session activeOrganizationId. Selection bar rebuilt inline Bone: mono count, outline Approve Selected / Mark Selected Paid / Export CSV + Clear; Approve expands an inline confirm (Espresso pill in-bar); Mark Selected Paid expands an inline optional payout-reference input (replacing `window.prompt` — Prompt-1 audit flag closed; grep 0). Bulk-select clears on filter change (10c lock preserved, documented). Footer mono count/indicator + RTL chevron flips; aria-busy on grid; empty/error rows (inline retry, filter-clear, "No reports awaiting review"). Admin navbar "New Report" removed (admins don't create). New i18n key `admin.columns.amount.label` ×7.
- **Admin review** (`87669a4`): review dropdown + pay modal (with Razorpay demo button + EPC QR) replaced by a Bone decision panel in the right rail BELOW the audit trail (audit pinned top of rail; mobile stacks audit→panel). Header rebuilt as ledger document: tag/title, default StatusBadge, mono meta (`#tag · date · owner`), Geist Mono 4xl total anchor, 6-node Stepper (PAID index 5 terminal), description line. Decision panel: reviewer-notes textarea (Bone fill, 48px), Approve = sole Espresso pill (+ inline no-expenses block with reason), Request revision outline, Reject outline expanding an inline reason confirm (Madder outline confirm; reason posts as audit comment since the transition schema has no reason field — agent decision), Mark paid outline expanding an inline payout-reference field + Espresso confirm ("becomes the primary when expanded"; composed from existing `setPayoutReference` → `transition` endpoints instead of a schema change — agent decision). One-primary-per-state from `canAdminTransition`; PAID renders no panel. Share-audit-link kept inside the panel. Mobile sticky bottom bar: Approve full-width (or Mark-paid outline when ACCEPTED, or back link) + overflow menu (44px targets). Review expenses → Description/Type(mono tag)/Date/Amount mono table with total row + min-width scroll on mobile; attachment captions mono. Navbar actions stripped; `review-actions.tsx`/`review-pay.tsx` deleted.
- **Reporting** (`a2d5134`): H1 + org/range mono meta (session org + store dates). Money timeline stroke → Cyan ink step; new count series end-to-end (`reporting.reportsOverTime` procedure: repository `createdCountSeries` raw SQL COUNT grouped by period + service gap-fill + DTO) with a "Reports over time" card (Geist Mono count total, empty state, a11y-labeled chart; keyboard inspection stays on the money timeline only). Cost-unit/member bars were already cyan-ink-chart tokens. Budget bars preserved via byCostUnit card (capped-only rows). Default range is 7 days (store), so live capture showed empty states; count logic is typechecked + query-verified shape-identical to the money series.
- **Member mobile addendum** (`45b9d66`): `/reports` <640px gets a card list (title + StatusBadge + mono amount/date/cost-unit, tap→detail, grouped-row labels, filters preserved in Sheet, pagination sticky bottom on mobile only) — closing Prompt #3 blocker #2. Desktop table hidden on mobile; empty states unchanged.
- **Seeded verification (new vs Entry 25)**: logged in as seeded chairman via UI. Retro-captures: dashboard (tour skipped, stats/cyan bars/terrazzo recent table), member detail DRAFT (stepper, total anchor, Submit Espresso, expenses/attachments), admin list (mono headers, selection bar + approve confirm screenshot, statuses), review NEEDS_REVISION (Reject expand screenshot, cancelled without mutation), ACCEPTED (Mark paid expand screenshot, cancelled), PENDING in Vistara org via org switcher (Accept primary, attachments), PAID terminal (no panel, stepper 6), mobile review (sticky Accept bar), member reports mobile cards, admin RTL mirror, reduced-motion. `/tmp/recon-p3-*.png` + `/tmp/recon-p4-*.png`. No decisions were executed against seeded data (all expands cancelled).
- **Verification**: typecheck 15/15 (forced web run after Column-type fix) · check 9/9 (parity 1198 keys) · test 11/11 (650) · build 7/7. Greps: purple/violet 0 in app modules, Signal Orange 0, Newsreader 0, literal `#00b3dd` only as comment references, `window.prompt` 0 in admin/review. Cache note: `.turbo` now 10G / `.next` 4.3G after this prompt's build — prune decision deferred to user (milestone cadence).

---

## Entry 27 — Pre-spend + settings rebuilds (Prompt #5, three commits + cache prune)

- **Why**: Prompt #5 — `/pre-spend` (member + admin) and core settings (shell/hub, user, org) on Duna Linen. Approved cache prune executed first: `rm -rf .turbo apps/web/.next/cache node_modules/.cache/turbo` reclaimed ~10G (`.turbo` 10G→rebuilt 3.6G, `.next` 4.3G→5.4G after gates). Commits: `5f0779b` feat(pre-spend), `5e578b2` feat(settings) shell+hub, then feat(settings) user+org below.
- **Pre-spend** (single-page app, both roles): H1 "Pre-spend" Inter 500 + Geist Mono "N requests" meta, Espresso "New request" pill toggling a collapsible Paper form card (Title/amount+currency/cost-unit/purpose at 48px Bone fields with labels + `<bdi>` mono amount; Submit Espresso + Madder Cancel text; submit clears+collapses). Status counts → Bone cards with Geist Mono figures. List → terrazzo table (mono eyebrow headers TITLE/STATUS/ESTIMATED/COST UNIT/SUBMITTED/ACTIONS, caption, hover) + mobile card list; segmented filter preserved; loading skeletons aria-busy; empty states (member zero: "No pre-spend requests yet" + Espresso pill; filter-zero variant). Pre-spend status ramp rendered dot+label pills (PENDING Ochre/APPROVED Moss/CONVERTED Espresso/REJECTED Madder). Admin actions inline: Approve Espresso pill, Reject outline expanding an inline reason textarea + Madder-outline confirm (wires the existing `reviewNote` field — no backend change), Convert outline; CONVERTED links to its report; REJECTED shows stored reviewNote mono. No detail route/stepper exists (inline expand chosen — agent decision). Verified live as chairman: created a QA test request, rejected it with reason (toast + Rejected row), mobile cards; as student: empty state + org settings redirect (307→dashboard, server-gated).
- **Settings shell/hub**: shared primitives restyled once (SettingsTitle 28px; SettingsSubtitle fixed from nested `<h1>` to `<p>` 15px muted; SettingsCard Bone shell + Paper inset-ring content; card labels mono eyebrow). Document columns narrowed max-w-4xl→max-w-3xl (640–720px band) across user/org pages — Prompt #6 `project-map.tsx` explicitly reverted. Hub rebuilt: H1 "Settings" + grouped Bone cards (icon/title/description + whole-card link + "Open →" with RTL flip), role-aware via existing `useSettingsGroup` (billing owner-only preserved). Sidebar structure untouched (sentence-case labels already; section headings keep existing muted styling — agent decision: sidebar is navigation chrome, not a document eyebrow).
- **User settings**: general — profile/language/currency cards inherit new primitives; locale+currency selects raised to 48px Bone style; save-bar (existing Prompt-8) untouched. Bank details — Bone callout with Ink leading rule + new i18n disclosure ("encrypted and sealed into an unchangeable snapshot when a report is submitted", ×7, parity 1199; no cipher names); IBAN input Geist Mono via `IbanInput` (now wrapped `<bdi dir="ltr">`), 48px Bone fields + 2px focus ring on create-dialog fields; created-on captions mono. Notifications — existing radio preference (no per-event switches exist; agent decision: preserved as built) with 44px min row targets. Encryption code untouched.
- **Org core**: general — inherits shell primitives (verified live). Members — grid already terrazzo: name mono, joined mono `<bdi>`, footer mono pagination with RTL chevron flips; role badges already text+dot (never color-only, preserved); role change/remove stay in the existing UpdateMemberSheet (inline-confirm spec deviation — sheet is the built pattern, Prompt #6 may revisit); Domain Auto-Join card preserved. Allowances — numeric inputs Geist Mono tabular 48px (InputGroup); policy-guardrails card preserved above (verified live). Cost units — BudgetProgressBar section preserved (capped-only, over-budget callout logic untouched); tag mono in grid cells; add/edit flows (sheets) preserved. Billing — tier cards inherit primitives (Starter/Growth/Business/Scale verified live incl. prices/seats; "Manage subscription"/Stripe portal flow untouched; no billing-history table exists — deviation noted).
- **Verification**: gates once at end — typecheck 15/15 (forced web run after Select null-coercion fix) · check 9/9 (parity 1199) · test 11/11 (650) · build 7/7. Screenshots `/tmp/recon-p5-{prespend,prespend-before,prespend-member-empty,prespend-mobile,settings-hub,user-general,bank,bank-rtl,notifications,members,costunits,allowances,billing,org-general,reduced-motion}.png` (chairman + student logins; tour skipped per page). Greps: purple/violet 0, Signal Orange 0 in app modules, Newsreader 0, no `window.prompt`, no crypto names in new copy.

---

## Entry 13 — Platform-Wide Jeton Editorial Fintech Redesign

- **Why**:
  1. Replace the previous Duna/Linen/Newsreader visual system with the **Jeton — Editorial Fintech on Warm Marble** design language across the entire platform (tokens, typography, shared `@reimbursex/ui` primitives, marketing pages, and authenticated workspace routes).
- **How Implemented**:
  - **Design Tokens & Tailwind v4 (`packages/ui/src/styles/tokens.css`, `apps/web/src/styles/globals.css`)**:
    - Switched canvas to **Paper White (`#ffffff`)**, primary body/heading ink to **Ink Roast (`#360802`)**, and primary brand CTA/accent to **Signal Orange (`#f73b20`)** with `#f84d35` hover tint.
    - Added Jeton surface & category tokens: `#fdedea` (`linen-blush`), `#e7dcdb` (`sand-wash`), `#ababab` (`ash-grey`), `#000000` (`carbon-black`), `#f5ffbb` (`citrus-wash`), `#bcffbb` (`mint-wash`), `#fb2d54` (`coral-red`), `#477ee9` (`cobalt-blue`), and `#34c771` (`emerald-green`).
    - Set Jeton radii (`cards: 16px`, `inputs: 16px`, `buttons: 12px`, `links: 8px`, `nav: 84px`, `pills: 9999px`), inverted card shadow (`rgba(0,0,0,0.05) 0px -4px 16px 0px`), and `1200px` max container width.
  - **Typography (`apps/web/src/app/layout.tsx`)**: Removed `Newsreader` serif and `Inter`; loaded `DM_Sans` (`400`, `500`) as `--font-sequel-sans` across all contexts.
  - **Shared UI Primitives (`packages/ui/src/components/*`)**: Updated `button.tsx` (`12px` radius, `0.03em` tracking, `#f73b20` fill), `input.tsx`, `textarea.tsx`, `select.tsx`, `native-select.tsx`, `checkbox.tsx`, `switch.tsx`, `dropdown-menu.tsx`, `combobox.tsx`, `range-filter.tsx`, `input-group.tsx`, `radio-group.tsx`, and `status-badge.tsx` to use warm-tinted `rgba(247,59,32,0.05)` inputs and `sand-wash` hairlines.
  - **Marketing & Pricing (`marketing-hero.tsx`, `marketing-landing.tsx`, `apps/web/src/app/pricing/page.tsx`)**: Removed photography overlay and serif/italic styling; rebuilt hero with oversized weight-500 typography (`leading-[0.95]`), category-coded feature tiles (`#fb2d54`, `#34c771`, `#477ee9`), `citrus-wash` banking highlight card with inverted shadow, and `84px` nav pill CTA.
  - **App Views**: Replaced remaining `bg-mist`, `border-stone`, `ring-stone`, and `rounded-[6px]` input styles across `developers/page.tsx`, `tools/*`, `mcp/connect/*`, `app-filter-chips.tsx`, `locale-switcher.tsx`, `general-content.tsx`, and `onboarding-create-organization-form.tsx`.
- **Verification**:
  - `bunx biome check --write --unsafe packages/ui/src apps/web/src`: Passed cleanly.
  - `bun run check`: 9/9 tasks passed (Biome + i18n parity 1199 keys across 7 locales).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.
  - Committed locally.

---

## Entry 14 — Platform-Wide Content, Brand Unification & Secondary Page Polish

- **Why**:
  1. Eliminate split branding (`Replevy` / `replevy.in` / `replevy.maheshs.tech` vs `ReimburseX` / `reimbursex.maheshs.tech`) across public, marketing, SEO, legal, auth, and MCP pages.
  2. Replace generic/outdated copy with concise product storytelling highlighting ReimburseX's 13-tool Streamable HTTP MCP server, Browser Device-Auth pairing, 30+ FX currencies, 7 languages (including Arabic RTL), Pre-Spend guardrails, and UPI QR settlements.
  3. Upgrade `/about`, `/contact`, and `/docs` to match Jeton's `1200px` Paper White layout, `16px` inverted-shadow cards, and Signal Orange accents.
- **How Implemented**:
  - **Metadata & Discovery (`apps/web/src/app/layout.tsx`, `robots.ts`, `sitemap.ts`, `llms.txt/route.ts`, `.well-known/mcp.json/route.ts`, `.well-known/agent-card.json/route.ts`, `api/agent-md/route.ts`, `api/seo/indexnow/route.ts`)**: Unified all metadata, canonical URLs, MCP/Agent discovery manifests, and `llms.txt` to **ReimburseX** and `https://reimbursex.maheshs.tech`, adding Browser Device-Auth endpoints to `mcp.json`.
  - **Marketing & Pricing (`marketing-hero.tsx`, `marketing-landing.tsx`, `pricing/page.tsx`)**: Updated hero, FAQs, JSON-LD `STRUCTURED_DATA`, navbar wordmark, and footer to ReimburseX with concrete product capabilities.
  - **Secondary Pages (`about/page.tsx`, `contact/page.tsx`, `docs/page.tsx`, `tools/*`, `compare/[slug]`, `solutions/[slug]`, `content/legal/*`)**: Rebuilt `/about`, `/contact`, and `/docs` with Jeton `1200px` grid, `16px` inverted-shadow cards, and `MarketingFooter`, and unified brand copy across legal docs, free tools, comparisons, and solution pages.
  - **Auth, MCP & App Views (`auth/*`, `mcp/authorize`, `mcp/connect`, `r/[token]`, `settings/org/developers`, `epc-code.ts`)**: Unified remaining user-facing strings to ReimburseX.
- **Verification**:
  - `bunx biome check --write --unsafe apps/web/src`: Passed cleanly.
  - `bun run check`: 9/9 tasks passed (`1199 keys across 7 locales`).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.
  - Committed locally.

---

## Entry 15 — 11 Tactile Micro-Interactions Motion System

- **Why**:
  1. Elevate motion craft and tactile responsiveness across ReimburseX without altering the Jeton visual design, respecting `prefers-reduced-motion` globally via `<MotionConfig reducedMotion="user">`.
- **How Implemented**:
  - **Core Motion Primitives (`apps/web/src/components/motion/`)**:
    1. `radial-reveal.ts` + `globals.css`: View Transitions API radial clip-path reveal expanding from click coordinates `(clientX, clientY)`.
    2. `connected-progress.tsx`: Continuous spring-animated connector lines between completed steps (`ConnectedProgress`).
    3. `skeleton-crossfade.tsx`: Smooth `AnimatePresence mode="wait"` crossfade from skeleton placeholders into real content (`SkeletonCrossfade`).
    4. `live-field-feedback.tsx`: Real-time animated validation requirement checklist (`LiveFieldFeedback`).
    5. `elastic-scroll.tsx`: Damped rubber-band overscroll resistance & spring-back (`ElasticScroll`).
    6. `swipe-action-row.tsx`: Progressive drag-distance action reveal (`SwipeActionRow`).
    7. `hold-to-confirm-button.tsx`: Press-and-hold (`800ms`) fill bar that cancels cleanly if released early (`HoldToConfirmButton`).
    8. `floating-selection-toolbar.tsx`: Context toolbar floating above selected text with Copy / Quote actions (`FloatingSelectionToolbar`).
    9. `particle-burst.tsx`: Lightweight 10-particle Jeton-colored celebration burst (`fireParticleBurst`).
    10. `animated-empty-list.tsx`: Natural `AnimatePresence mode="popLayout"` transition into empty states (`AnimatedEmptyList`).
  - **Screen Wiring**:
    - `locale-switcher.tsx`: Radial reveal on language switches.
    - `async-boundary.tsx`: Smooth skeleton-to-content fade-in across all `<AsyncBoundary>` routes.
    - `upload-dropzone.tsx`: Multi-selection file stacking (fanned card deck + live count badge on drag-over).
    - `auth-form.tsx`: Live password requirement checklist as the user types.
    - `mcp/connect/consent-client.tsx`: Particle burst on AI agent authorization.
    - `settings/org/developers/page.tsx`: `HoldToConfirmButton` for revoking API keys.
    - `pre-spend/page.tsx`: `SkeletonCrossfade`, `ElasticScroll`, `FloatingSelectionToolbar`, and mobile `SwipeActionRow`.
    - `product-tour.tsx`: Continuous `ConnectedProgress` step track.
    - `docs/page.tsx`: `FloatingSelectionToolbar` over documentation & curl blocks.
- **Verification**:
  - `bun run check`: 9/9 tasks passed (`1199 keys across 7 locales`).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.
  - Committed locally.

---

## Entry 16 — 10-Step Hero Unslop, Full-Screen Visuals, Preloader & Custom Logo

- **Why**:
  1. Remove generic hero eyebrows and clutter, establish distinctive typography with a strict 4-size scale, introduce full-screen architectural hero visuals with a live Media Switch, spread the hero layout across corners, and add a brief curtain preloader triggering a masked text reveal.
- **How Implemented**:
  - **Custom SVG Logo & Favicon (`apps/web/public/icons/reimbursex-mark.svg`, `apps/web/src/components/brand-logo.tsx`)**: Replaced legacy `Replevy-icon-light-filled.svg` references with a bespoke ReimburseX geometric mark (`#360802` + `#F73B20`).
  - **Typography (`apps/web/src/app/layout.tsx`, `apps/web/src/styles/globals.css`)**: Switched to `Bricolage_Grotesque` (`--font-display`) + `Plus_Jakarta_Sans` (`--font-sans`) and enforced a strict 4-size scale across marketing pages (`clamp(3.25rem,8.5vw,6.5rem)` display, `clamp(2rem,4.5vw,3.5rem)` heading, `20px` lead, `15px` body/nav).
  - **Generated Full-Screen Visuals (`apps/web/public/images/hero-marble.jpg`, `apps/web/public/images/hero-obsidian.jpg`)**: Generated 2 editorial 16:9 fintech architectural visuals via `image-generator`.
  - **Preloader & Spread Hero (`apps/web/src/components/hero-preloader.tsx`, `apps/web/src/components/marketing-hero.tsx`)**: Built a 750ms curtain preloader that lifts into a masked upward text reveal, spreading the headline (top-left), 1-line summary (bottom-left), and CTA + `01 / 02` Media Switch (bottom-right) across a responsive full-viewport canvas.
  - **Eyebrow Removal & Simple Header (`marketing-landing.tsx`, `about/page.tsx`, `contact/page.tsx`, `docs/page.tsx`)**: Removed all small uppercase eyebrow labels above headlines and simplified `MarketingNavbar` to Logo + Features / Docs / Pricing + Sign in pill.
- **Verification**:
  - `bun run check`: 9/9 tasks passed (`1199 keys across 7 locales`).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.
  - Committed locally.

---

## Entry 17 — Frontend Brand Switch to Replevy & Bespoke Illustrator SVG Emblem

- **Why**:
  1. Rebrand all frontend visual copy and metadata to **Replevy** while keeping backend internals, endpoints, and domains (`reimbursex.maheshs.tech`) untouched until requested.
  2. Craft a classic, scalable Swiss-fintech SVG emblem for **Replevy** matching the `#360802` Ink Roast + `#F73B20` Signal Orange palette.
- **How Implemented**:
  - **Bespoke Replevy SVG Logo (`apps/web/public/icons/replevy-mark.svg`, `apps/web/src/components/brand-logo.tsx`, `apps/web/src/components/app-logo.tsx`)**: Designed an architectural rounded-square emblem containing a geometric `R` monogram whose forward settlement leg breaks out in Signal Orange (`#F73B20`), paired with the `Replevy` wordmark in `Bricolage Grotesque`. Replaced the legacy `move e.V.` SVG in `app-logo.tsx` and updated `icons` in `layout.tsx`.
  - **Frontend Brand Unification**: Updated visible product names from `ReimburseX` to `Replevy` across `layout.tsx`, `page.tsx`, `not-found.tsx`, `marketing-landing.tsx`, `pricing/page.tsx`, `about/page.tsx`, `contact/page.tsx`, `docs/page.tsx`, `compare/[slug]/page.tsx`, `tools/*`, `mcp/authorize/page.tsx`, `mcp/connect/page.tsx`, `r/[token]/page.tsx`, `auth/*`, `mcp-connect-view.tsx`, and `legal-document-page.tsx`.
- **Verification**:
  - `bun run check`: 9/9 tasks passed (`1199 keys across 7 locales`).
  - `bun run typecheck`: Passed.
  - `bun run test`: Passed.
  - `bunx turbo run build --filter=@reimbursex/web...`: Passed cleanly.
  - Committed locally.

---

## Entry 18 — Bespoke Replevy Reciprocal Ledger Fold Logo

- **Why**:
  1. Replace the rounded-rectangle + `"R"` mark with an original, naked geometric fintech emblem grounded in modern identity design (zero container box, zero typed letterform, strict grid symmetry, 16×16px favicon legibility).
- **How Implemented**:
  - **Reciprocal Ledger Fold Mark (`apps/web/public/icons/replevy-mark.svg`, `apps/web/src/components/brand-logo.tsx`, `apps/web/src/components/app-logo.tsx`)**: Constructed two 180°-mirrored, 45°-chamfered geometric planes on a `32 × 32` grid separated by a crisp negative-space channel — `#360802` Ink Roast (`#FFFFFF` on dark) outgoing plane and `#F73B20` Signal Orange returning settlement plane — paired with the `Replevy` wordmark in `Bricolage Grotesque`.
- **Verification**:
  - `bun run check`: 9/9 tasks passed.
  - `bun run typecheck`: 15/15 tasks passed (skipped `next build` per user's localhost workflow).
  - Committed locally.

---

## Entry 19 — 7 Scroll-Choreography Section Transitions on Landing

- **Why**:
  1. Replace flat horizontal section dividers with 7 intentional, scroll-driven transitions (`useScroll`, `useTransform`, `useSpring`) that guide visitors smoothly through Replevy's complete product story.
- **How Implemented**:
  - **Scroll Transitions Toolkit (`apps/web/src/components/scroll/scroll-transitions.tsx`)**:
    1. `AnimatedEdgeTransition`: Diagonal architectural skew/elevation scrub slicing out of the Hero.
    2. `SharedClaimBridge`: Traveling Report `#128` snapshot bridging between sections.
    3. `ExpandingPanelSection`: Inset rounded panel (`scale: 0.86 -> 1`, `radius: 32px -> 0px`) expanding to full bleed.
    4. `TypographyZoomSection`: Sticky scroll stage zooming `"30+ Currencies"` (`scale: 1 -> 10`) until it dissolves into the next section.
    5. `PushbackSection`: Receding scale/opacity depth transition as the Audit Trail glides up.
    6. `FullscreenTakeoverSection`: Framed live workspace ledger expanding to viewport width before Pricing.
    7. `SeamlessBlendDivider`: Soft atmospheric Linen Blush mist dissolving between Pricing, FAQ, and Closing CTA.
  - **Landing Integration (`apps/web/src/components/marketing-landing.tsx`)**: Wired all 7 transitions with new **13-Tool MCP / Zero-AI Agent**, **30+ Currencies**, and **Live Ledger Takeover** showcase sections.
- **Verification**:
  - `bun run check`: 9/9 tasks passed.
  - `bun run typecheck`: 15/15 tasks passed (skipped `next build` per user's localhost workflow).
  - Committed locally.

---

## Entry 20 — Interactive Homepage Overhaul & 4-Column Replevy Footer

- **Why**:
  1. Remove the broken scroll voids (`135vh` zoom stage, `skewY` tilt, `scale` wrappers) that distorted spacing and left half-empty sections.
  2. Replace thin placeholder cards with interactive product showcases and fix the cluttered single-row footer shown in user review.
- **How Implemented**:
  - **Scroll Cleanup (`apps/web/src/components/scroll/scroll-transitions.tsx`)**: Replaced layout-distorting scroll wrappers with clean, geometry-preserving `SectionReveal` (`whileInView` fade + subtle `16px` rise).
  - **Interactive Homepage (`apps/web/src/components/marketing-landing.tsx`)**:
    - **Product Bento**: Interactive `USD / EUR / GBP → INR` FX preview card, live Cost Centre budget progress bar + Mod-36 GSTIN check card, and UPI QR + UTR settlement card.
    - **Interactive MCP Showcase**: Ink Roast showcase with clickable prompt tabs (`File Travel Claim`, `Audit Pending Claims`, `Check Budget Cap`) displaying live tool sequences and workspace results.
    - **Interactive 4-Stage Lifecycle**: Clickable stages (`01 Pre-Spend Approval`, `02 Sealed Banking Snapshot`, `03 Attributed Audit Trail`, `04 Revocable Auditor Link`) updating a live preview panel.
    - **7-Language Strip + 4-Tier Pricing Grid + FAQ + Closing CTA**: Tight vertical rhythm and full product clarity.
    - **4-Column `MarketingFooter`**: Uses bespoke `<BrandLogo />` (`Reciprocal Ledger Fold`) and 4 organized columns (`Product`, `Developers`, `Tools & Use Cases`, `Company`).
- **Verification**:
  - `bun run check`: 9/9 tasks passed.
  - `bun run typecheck`: 15/15 tasks passed (skipped `next build` per localhost workflow).
  - Committed locally.

---

## Entry 21 — Cybersecurity Audit Fixes: SSRF, CSRF, OAuth 2.1, Pre-Spend Authz & Headers

- **Why**:
  1. Remediate SSRF, CSRF, OAuth 2.1 redirect/replay, Pre-Spend cross-tenant IDOR & self-approval, and Next.js image proxy vulnerabilities identified during full security review.
- **How Implemented**:
  - **SSRF Hardening (`apps/web/src/server/shared/url-safety.ts`, `webhook-dispatcher.ts`, `report-guards.ts`)**: Added `isPrivateOrReservedIp()` (blocking IPv4-mapped IPv6 `::ffff:...`, hex/decimal/octal IPs, CGNAT `100.64.0.0/10`, and `.localhost` subdomains), `assertSafeExternalUrlAsync()` with `dns.lookup` verification, and `redirect: "error"` on outbound webhook `fetch()` calls.
  - **CSRF & OAuth 2.1 / Device-Auth Hardening (`apps/web/src/server/shared/csrf.ts`, `api/mcp/connect/approve/route.ts`, `poll/route.ts`, `api/mcp/oauth/authorize/route.ts`, `token/route.ts`)**:
    - Added `isSameOriginRequest(req)` on cookie-authenticated `POST` routes and enforced `application/json` on `approve/route.ts`.
    - Replaced `startsWith("http://localhost")` with strict `new URL(redirectUri)` hostname validation.
    - Enforced single-use OAuth authorization code consumption (Redis `SET NX EX` + in-memory fallback), `crypto.timingSafeEqual` for PKCE verification, and `Cache-Control: no-store, max-age=0` on token responses.
  - **Pre-Spend Authorization (`apps/web/src/server/api/routers/pre-spend.ts`)**: Verified `costCenterId` belongs to `ctx.organizationId` in `create`, and enforced `PENDING` state plus `Settings.preventSelfApproval` in `review`.
  - **Next.js Security Headers & Image Proxy Lockdown (`apps/web/next.config.js`)**: Added `Strict-Transport-Security: max-age=31536000; includeSubDomains` and removed wildcard `hostname: "*"` from `images.remotePatterns`.
- **Verification**:
  - `bun run check`: 9/9 tasks passed.
  - `bun run typecheck`: 15/15 tasks passed.
  - `bun run test`: 650/650 tests passed across 65 test files (skipped `next build` per localhost workflow).
  - Committed locally.

---

## Entry 22 — Home Route Behavior, Active Organization Cookie Sync & Dashboard Query Loop Fix

- **Why**:
  1. Visiting `http://localhost:3000/` while signed in redirected straight to `/dashboard` instead of displaying the landing page.
  2. Newly created organizations via `organization.createSelfServe` updated the DB session but did not update Better Auth's browser `cookieCache` cookie, leaving `session.activeOrganizationId` null on `/dashboard` (`"Organization could not be loaded."` and failing `orgProcedure` tRPC queries).
  3. `DashboardSpendInsights` created an un-memoized `new Date()` on every render, causing `api.dashboard.submittedStats.useQuery` to change query keys and abort/refetch in a loop (`net::ERR_ABORTED`).
  4. `preferences.getDisplay` was a `protectedProcedure` called by `CurrencyProvider` on public/auth routes, logging `UNAUTHORIZED` console errors.
  5. `TrialSidebarNotice` passed `<Link>` to Base UI `<Button>` without `nativeButton={false}`, triggering a Base UI accessibility warning.
- **How Implemented**:
  - **`apps/web/src/app/page.tsx` & `apps/web/src/components/marketing-landing.tsx`**: Removed the automatic `redirect(ROUTES.USER_DASHBOARD())` on `/`; passed `isSignedIn={Boolean(session?.user)}` to `<MarketingLanding />` and `<MarketingNavbar />` so signed-in visitors see a `Dashboard` link in the top bar while remaining on `/`.
  - **`apps/web/src/modules/onboarding/components/onboarding-create-organization-form.tsx`**: Called `await authClient.organization.setActive({ organizationId: organization.id })` in `createOrg.onSuccess` before redirecting so the browser session cookie updates immediately.
  - **`apps/web/src/modules/shared/components/app-sidebar-menu.tsx`**: Added a one-shot `useEffect` (guarded by `autoSelectedRef`) that activates the user's first organization if `activeOrgQuery` settles with `null`.
  - **`apps/web/src/modules/dashboard/components/dashboard-spend-insights.tsx`**: Memoized `startDate` and `endDate` with `useMemo` to keep the tRPC query key stable across renders.
  - **`apps/web/src/server/api/routers/preferences.ts`**: Changed `getDisplay` to `publicProcedure` returning `{ locale: "en", preferredCurrency: "INR" }` when unauthenticated.
  - **`apps/web/src/modules/shared/components/trial-sidebar-notice.tsx`**: Added `nativeButton={false}` to `<Button render={<Link ... />} />`.
- **Verification**:
  - Verified live in browser on `http://localhost:3000/` (no redirect to `/dashboard`, `Dashboard` nav CTA shown) and `http://localhost:3000/dashboard` (organization, stats, charts, and report list load cleanly with zero reload loops).
  - `bun run check`: 9/9 tasks passed.
  - `bun run typecheck`: 15/15 tasks passed (skipped `next build` per localhost workflow).
  - Committed locally.

---

## Entry 23 — Route Speed Optimization, De-Slop Icons, Responsive Tables, Pre-Spend/Feedback 7-Locale i18n & Live FX Wiring

- **Why**:
  1. Local routes felt slow because `devDelayMiddleware` injected 100–500ms random sleep on every tRPC call and `fx.rates` fanned out N sequential/parallel `getExchangeRate` calls on cold cache.
  2. Several routes lacked route-specific `loading.tsx` skeletons and eagerly bundled `ProductTour` + `CommandPalette` in the `(app)` layout.
  3. AI-slop icons (`SparklesIcon`, `BotIcon`) remained in navigation, MCP views, and the product guide.
  4. `pre-spend/page.tsx` and `beta-feedback-button.tsx` still contained hardcoded English copy instead of 7-locale i18n keys.
  5. `DashboardSpendInsights`, `CostUnitBudgets`, and `AppFilterChips` used static `formatMoney(...)` instead of live FX conversion (`useCurrency().formatConverted`).
- **How Implemented**:
  - **Performance (`apps/web/src/server/api/trpc.ts`, `fx.service.ts`, `fx.ts`, `app-overlays.tsx`, `(app)/layout.tsx`, 5 `loading.tsx` files)**:
    - Default-disabled `devDelayMiddleware` (opt-in via `ENABLE_DEV_DELAY=true`).
    - Added `getExchangeRatesTable(base, codes)` with L1 in-memory cache (15 min) + single Redis key `fx:table:{base}` (60 min) + single Frankfurter/Open ER API fetch.
    - Lazy-loaded `ProductTour` and `CommandPalette` via `next/dynamic(..., { ssr: false })` in `app-overlays.tsx`, and added `loading.tsx` skeletons for `dashboard`, `mcp`, `reports/[id]`, `admin/reports`, and `admin/reporting`.
  - **De-Slop Icons & Responsive Tables (`app-sidebar.tsx`, `mcp-connect-view.tsx`, `mcp/connect/page.tsx`, `product-tour.tsx`, `dashboard-report-list.tsx`, `reports-list.tsx`)**:
    - Replaced all `SparklesIcon` / `BotIcon` instances with `PlugIcon`, `CpuIcon`, `MessageSquareTextIcon`, and `CompassIcon`.
    - Added `overflow-x-auto` to desktop table containers and `flex-wrap` to MCP tab lists for tablet/mobile viewports.
  - **i18n (`packages/i18n/messages/*.json`, `pre-spend/page.tsx`, `beta-feedback-button.tsx`)**:
    - Added `modules.preSpend` and `modules.shared.betaFeedback` across all 7 locales (`en`, `hi`, `de`, `es`, `fr`, `ja`, `ar`), bringing parity to 1,261 keys.
  - **Live FX (`dashboard-spend-insights.tsx`, `cost-unit-budgets.tsx`, `app-filter-chips.tsx`)**:
    - Wired all chart series, tooltips, budget progress bars, and amount-range filter chips to `useCurrency().convertFrom` / `formatConverted`.
- **Verification**:
  - `bun run check`: 9/9 tasks passed (`messages parity ok (1261 keys across 7 locales)`).
  - `bun run typecheck`: 15/15 tasks passed.
  - `bun run test`: 11/11 tasks passed (`65/65` test files, `650/650` tests in `@reimbursex/web`, skipped `next build` per localhost workflow).
  - Committed locally.

---

## Entry 24 — End-to-End Visual & Responsive Audit Fixes Across All Routes (Desktop & Mobile)

- **Why**:
  1. Browser visual audit across desktop (`1440×900`) and mobile (`375×812`) uncovered mobile header clipping on public pages, missing mobile sidebar triggers on `(app)` routes, crushed `119px` mobile `<main>` + React hydration mismatch on `/settings`, `SegmentedControl` left-edge pill sliver & mobile clipping on `/pre-spend`, right-edge table clipping on `/pre-spend`, orphaned table header on empty `/reports`, squished `/admin/reports` mobile table, mobile card overflow + hardcoded `₹` on `/admin/reporting`, awkward workspace pill wrapping on `/mcp`, and duplicated step numbers in `ProductTour` / `ConnectedProgress`.
- **How Implemented**:
  - **Public Header (`apps/web/src/components/marketing-landing.tsx`, `locale-switcher.tsx`)**: Wrapped `<LocaleSwitcher>` in `<div className="hidden sm:block">`, converted `LocaleSwitcher` to `cn(...)`, added `whitespace-nowrap` and compact spacing so `Replevy`, `Docs`, `Pricing`, and `Dashboard` / `Sign in` fit cleanly inside `375px` mobile.
  - **Mobile Navigation (`apps/web/src/components/navbar.tsx`, `pre-spend/page.tsx`, `mcp-connect-view.tsx`)**: Added `<SidebarTrigger className="shrink-0 md:hidden" />` across `Navbar`, `/pre-spend`, and `/mcp` headers.
  - **Settings Mobile Drawer & Hydration (`settings-layout.tsx`, `use-settings-group.ts`)**: Collapsed desktop `SettingsSidebar` below `md:` (`hidden md:block`) with a mobile `< Dashboard` + `Menu` `<Sheet>` drawer, and gated `useSettingsGroup` on `mounted` so SSR and initial hydration match (`0 Issues`).
  - **Tables & Controls (`segmented-control.tsx`, `pre-spend/page.tsx`, `reports-list.tsx`, `create-columns.tsx`, `admin-reports-grid.tsx`, `reporting-card.tsx`, `reporting-reports-timeline.tsx`)**: Removed the inset left border sliver on rounded `SegmentedControl` pills and enabled `flex-wrap` on `<sm`; made `pre-spend` action buttons compact `size="sm"` horizontal rows with bounded title width; hid empty desktop `/reports` table header when `rows.length === 0`; hid `tag` column below `640px` in `/admin/reports` and wrapped `<Grid>` in `overflow-x-auto`; added `min-w-0 overflow-hidden` to `ReportingCard` and replaced `₹{...}` in `ReportingReportsTimeline` with `<CurrencyAmount />`.
  - **Tour & MCP Pill (`product-tour.tsx`, `connected-progress.tsx`, `mcp-connect-view.tsx`)**: Removed duplicate numeric labels in `ConnectedProgress` and wrapped the `/mcp` active workspace pill cleanly on mobile.
- **Verification**:
  - Re-verified live in browser across `/`, `/pricing`, `/docs`, `/auth`, `/dashboard`, `/reports`, `/pre-spend`, `/mcp`, `/settings`, `/settings/org/general`, `/admin/reporting`, and `/admin/reports` at both `1440×900` and `375×812` — all checks passed with `0 Issues` in Next.js dev overlay.
  - `bun run check`: 9/9 tasks passed (`messages parity ok (1261 keys across 7 locales)`).
  - `bun run typecheck`: 15/15 tasks passed (skipped `next build` per localhost workflow).
  - Committed locally.

---

## Entry 25 — Full Monorepo, Codebase & Vercel Rebrand to Replevy (`@replevy/*`)

- **Why**:
  1. Complete the brand transition from `ReimburseX` / `@reimbursex/*` to **Replevy** (`@replevy/*`) across all workspace packages, source imports, agentic/SEO routes, legal markdown, email templates, PDF sidecar, Docker/CI configs, documentation, and Vercel project/domain configuration.
- **How Implemented**:
  - **Workspace & Codebase (`350` files)**: Renamed all 10 workspace packages (`@reimbursex/*` → `@replevy/*`), regenerated `bun.lock` via `bun install`, converted all `ReimburseX`/`reimbursex` identifiers in `apps/web`, `apps/api`, `packages/*`, `.github/workflows/build-images.yml`, `docker-compose.yml`, `README.md`, `DESIGN.md`, and `docs/*.md`, removed stale `.playwright-mcp/` logs, and removed the obsolete compare redirect block in `apps/web/next.config.js`.
  - **Vercel (`prj_95qqncLb9DRty6u9p3sEiIhUR3uI`)**: Renamed Vercel project `web` → `replevy`, added & verified custom domain `replevy.maheshs.tech` (`configuredBy: "A"`, `misconfigured: false`), and updated `BETTER_AUTH_URL` to `https://replevy.maheshs.tech` for `production` and `preview`.
- **Verification**:
  - `bun run check`: 9/9 tasks passed (`messages parity ok (1261 keys across 7 locales)`).
  - `bun run typecheck`: 15/15 tasks passed.
  - `bun run test`: 11/11 tasks passed (`65/65` test files, `650/650` tests in `@replevy/web`).
  - `bun run --filter=@replevy/web build`: `next build` compiled and generated all 68 static/dynamic routes cleanly in 20.25s.
  - Committed and pushed to `origin`.

---

## Entry 26 — Replevy v2.0.0 Production Cutover, `DEMO_MODE=false` & Branch Consolidation

- **Why**:
  1. Finalize the production release of **Replevy v2.0.0**, turn `DEMO_MODE` completely off across Vercel and local environments, bump semantic versions, consolidate all merged feature branches onto `main`, and verify the live production deployment at `https://replevy.maheshs.tech`.
- **How Implemented**:
  - **Vercel (`prj_95qqncLb9DRty6u9p3sEiIhUR3uI`)**: Set `DEMO_MODE=false` across `production`, `preview`, and `development`; synced `APPSIGNAL_APP_NAME=replevy-web` and `EMAIL_FROM="Replevy <noreply@maheshs.site>"`; confirmed `replevy.maheshs.tech` verified and old `reimbursex.maheshs.tech` removed.
  - **Local Env**: Set `DEMO_MODE=false` in `apps/web/.env`.
  - **Versioning & Changelog**: Bumped root `package.json` (`0.3.0` → `1.0.0`), `apps/web/package.json` (`1.3.1` → `2.0.0`), and `apps/api/package.json` (`1.1.2` → `2.0.0`), and added the `2.0.0` release section in `CHANGELOG.md`.
  - **Git Consolidation**: Fast-forward merged `final-design-pass-20260215` into `main`, deleted all 8 merged branches (`a11y-fixes-20260215`, `amount-type-filters-20260215`, `component-restyle-20260215`, `engineering-p0-20260226`, `filter-wiring-20260215`, `modernization-20260215`, `pattern-build-20260215`, `final-design-pass-20260215`), removed `origin/final-design-pass-20260215`, pushed `main`, and tagged `v2.0.0`.
- **Verification**:
  - `bun run check`: 9/9 tasks passed.
  - `bun run typecheck`: 15/15 tasks passed.
  - Production Vercel deployment on `main` verified `READY`.

---

## Entry 27 — SSR Organization Switcher, Non-Blocking Org Switch & MCP 300s Timeout Fix

- **Why**:
  1. Production screenshot showed `"Organization could not be loaded."` in the top-left sidebar even when dashboard data was loaded, because `AppSidebarMenu` ignored the server session and fired heavy uncached client Better Auth requests (`get-full-organization` + `list`) across `bom1 ↔ us-east-2` (~2.8s each).
  2. Switching organizations ran two sequential DB roundtrips (`setActive` → `setLastActiveOrganization`), locked `switching.current = true` indefinitely on success, and forced a destructive full-page `window.location.reload()`.
  3. Vercel production runtime errors showed **7× `Task timed out after 300 seconds`** on `GET /api/mcp` because the stateless Streamable HTTP MCP transport held idle SSE `GET` connections open until killed.
- **How Implemented**:
  - **SSR Org Switcher (`apps/web/src/app/(app)/layout.tsx`, `app-sidebar.tsx`, `app-sidebar-menu.tsx`)**: Resolved `activeMemberRole()` and a minimal Prisma membership list (`id`, `name`, `logo`) in parallel on the server and passed `initialActiveOrg` / `initialOrganizations` directly into `<AppSidebar>` → `<AppSidebarMenu>`, eliminating client auth waterfalls and `"Organization could not be loaded."` flashes.
  - **Instant Soft Org Switching (`app-sidebar-menu.tsx`, `use-switch-organization.ts`)**: Added optimistic org header state + spinner + checkmark, moved `setLastActiveOrganization` to fire-and-forget after `setActive`, released `switching.current` in `finally`, and replaced `window.location.reload()` with `await queryClient.invalidateQueries()` + `router.refresh()`.
  - **MCP Timeout Fix (`apps/web/src/app/api/mcp/route.ts`)**: Returned `405 Method Not Allowed` (`Allow: POST, OPTIONS`) immediately on `GET` and `DELETE` for the stateless Streamable HTTP server.
- **Verification**:
  - `bun run check`: 9/9 tasks passed.
  - `bun run typecheck`: 15/15 tasks passed.
  - Pushed to `origin/main` for production Vercel deploy.
