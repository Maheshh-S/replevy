"use client";

import { buttonVariants } from "@reimbursex/ui";
import {
	ArrowRightIcon,
	CheckCircle2Icon,
	CheckIcon,
	GlobeIcon,
	LockIcon,
	QrCodeIcon,
	ShieldCheckIcon,
	TerminalIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MarketingHero } from "@/components/marketing-hero";
import { SectionReveal } from "@/components/scroll/scroll-transitions";
import { cn } from "@/lib/utils";

const PRICING_TIERS = [
	{
		name: "Starter",
		price: "₹0",
		period: "/month",
		seats: "Up to 10 members",
		description: "For student clubs, fests, and early teams.",
		features: [
			"Unlimited multi-currency reports",
			"S3 receipt uploads & inline previews",
			"Cost centre tracking & UPI QR",
			"13-tool MCP server access",
		],
		cta: "Start free",
		href: "/auth",
		highlighted: false,
	},
	{
		name: "Growth",
		price: "₹999",
		period: "/month",
		seats: "Up to 25 seats",
		description: "For finance teams reviewing claims every week.",
		features: [
			"Everything in Starter",
			"Cost centre budget caps & pre-spend",
			"Duplicate claim & GSTIN Mod-36 checks",
			"Slack and Discord webhook alerts",
		],
		cta: "Start 14-day trial",
		href: "/auth",
		highlighted: true,
	},
	{
		name: "Business",
		price: "₹2,499",
		period: "/month",
		seats: "Up to 50 seats",
		description: "For organizations with multiple departments.",
		features: [
			"Everything in Growth",
			"Domain auto-join for your team",
			"UTR & Razorpay payout references",
			"CSV and PDF audit exports",
		],
		cta: "Start 14-day trial",
		href: "/auth",
		highlighted: false,
	},
	{
		name: "Scale",
		price: "₹6,999",
		period: "/month",
		seats: "Up to 100 seats",
		description: "For multi-club campuses and large finance teams.",
		features: [
			"Everything in Business",
			"Higher API & MCP rate limits",
			"Sealed AES-256-GCM snapshots",
			"Priority onboarding",
		],
		cta: "Talk to us",
		href: "/contact",
		highlighted: false,
	},
];

const FX_SAMPLES = [
	{ code: "USD", orig: "$49.00", rate: "84.50", inr: "₹4,140.50" },
	{ code: "EUR", orig: "€45.00", rate: "91.50", inr: "₹4,117.50" },
	{ code: "GBP", orig: "£38.00", rate: "108.00", inr: "₹4,104.00" },
];

const MCP_DEMOS = [
	{
		id: "file",
		tab: "File Travel Claim",
		prompt:
			"Create a draft report for my 290 km Bengaluru–Mysuru round trip and 2 days of meal allowance under GDGoC.",
		tool: "create_expense_report → add_expense_to_report → submit_expense_report",
		resultTitle: "Report #132 submitted · ₹5,080.00",
		resultMeta: [
			"Distance: 290 km × ₹12.00/km = ₹3,480.00",
			"Meals: 2 days × ₹800.00/day = ₹1,600.00",
			"Cost Centre: GDGoC VVIET · Within cap",
		],
	},
	{
		id: "audit",
		tab: "Audit Pending Claims",
		prompt:
			"Scan all pending claims for duplicate receipts, missing GST invoices, or cost centre overruns.",
		tool: "audit_pending_claims({ workspace: 'vistara-vviet' })",
		resultTitle: "4 claims audited · 1 flag raised",
		resultMeta: [
			"3 claims verified (GSTIN Mod-36 checksum valid)",
			"1 flagged: #129 missing receipt above ₹500 threshold",
			"Zero duplicate amounts detected",
		],
	},
	{
		id: "budget",
		tab: "Check Budget Cap",
		prompt:
			"Check remaining budget for Stage & Sound before submitting a ₹14,500 pre-spend request.",
		tool: "check_budget_status → request_pre_spend",
		resultTitle: "Pre-Spend #PS-41 created · PENDING",
		resultMeta: [
			"Cost Centre remaining: ₹32,400.00 / ₹50,000.00",
			"Status: Queued for Treasurer approval",
			"Auto-converts to report on approval",
		],
	},
];

const LIFECYCLE_STAGES = [
	{
		id: "prespend",
		step: "01",
		title: "Pre-Spend Approval",
		summary:
			"Approve travel or event budgets before money is spent, then convert approved requests directly into claims.",
		badge: "PENDING → APPROVED",
		rows: [
			{ label: "Request", value: "Stage & Sound PA Rental" },
			{ label: "Estimated", value: "₹14,500.00 INR" },
			{ label: "Cost Centre", value: "Gravviety Cultural Club" },
		],
	},
	{
		id: "banking",
		step: "02",
		title: "Sealed Banking Snapshot",
		summary:
			"UPI IDs and bank details are encrypted with AES-256-GCM and frozen into the report at submission.",
		badge: "AES-256-GCM SEALED",
		rows: [
			{ label: "Payee", value: "Meera Nair" },
			{ label: "UPI Handle", value: "meeranair@okhdfcbank" },
			{ label: "Sealed At", value: "Submission · 09:41 IST" },
		],
	},
	{
		id: "audit",
		step: "03",
		title: "Attributed Audit Trail",
		summary:
			"Every edit, approval, revision request, and payout reference is timestamped and attributed to its actor.",
		badge: "IMMUTABLE LOG",
		rows: [
			{ label: "09:41 IST", value: "Ananya R · SUBMITTED #128" },
			{ label: "11:02 IST", value: "Rohan K · ACCEPTED #128" },
			{ label: "16:20 IST", value: "Meera S · PAID · UTR 4329182" },
		],
	},
	{
		id: "share",
		step: "04",
		title: "Revocable Auditor Link",
		summary:
			"Share a read-only HMAC-signed report URL with external faculty or auditors without creating an extra seat.",
		badge: "READ-ONLY LINK",
		rows: [
			{ label: "Endpoint", value: "/r/hmac-verified-token" },
			{ label: "Access", value: "Read-only · Receipts included" },
			{ label: "Control", value: "Revocable anytime" },
		],
	},
];

const SUPPORTED_LOCALES = [
	{ code: "EN", name: "English" },
	{ code: "HI", name: "हिन्दी" },
	{ code: "DE", name: "Deutsch" },
	{ code: "ES", name: "Español" },
	{ code: "FR", name: "Français" },
	{ code: "JA", name: "日本語" },
	{ code: "AR", name: "العربية (RTL)" },
];

const FAQ_ITEMS = [
	{
		question: "What is Replevy?",
		answer:
			"Replevy is a multi-currency expense and reimbursement platform. Employees file claims via the web or Claude/Cursor (MCP), managers review against cost centre budgets and policy guardrails, and finance settles via UPI QR or bank UTR.",
	},
	{
		question: "How does the MCP server work with zero server-side AI?",
		answer:
			"Replevy exposes 13 typed tools over Streamable HTTP (/api/mcp) with Universal Browser Device Auth. Your team uses their own Claude, Cursor, or ChatGPT client — zero server-side AI markup.",
	},
	{
		question: "How does multi-currency work?",
		answer:
			"Employees can file a claim in 30+ foreign currencies. Replevy converts at live ECB/FX rates captured at submission time and keeps that figure fixed for the audit record.",
	},
	{
		question: "Which languages are supported?",
		answer:
			"Seven: English, Hindi, German, Spanish, French, Japanese, and Arabic, including a right-to-left layout for Arabic.",
	},
	{
		question: "How are bank details and receipts protected?",
		answer:
			"UPI IDs and bank details are encrypted with AES-256-GCM and sealed into the report when submitted, so approved figures cannot change. Receipts are served via an authenticated proxy, and shared audit links can be revoked.",
	},
];

const STRUCTURED_DATA = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			name: "Replevy",
			url: "https://reimbursex.maheshs.tech",
		},
		{
			"@type": "SoftwareApplication",
			name: "Replevy",
			applicationCategory: "BusinessApplication",
			operatingSystem: "Web",
			url: "https://reimbursex.maheshs.tech",
			description:
				"Multi-currency expense and reimbursement platform powered by a 13-tool Streamable HTTP MCP server, pre-spend approvals, cost centre budgets, and UPI QR payouts.",
			offers: PRICING_TIERS.map((tier) => ({
				"@type": "Offer",
				name: tier.name,
				price: tier.price.replace(/[^\d]/g, "") || "0",
				priceCurrency: "INR",
			})),
		},
	],
};

export function MarketingNavbar({
	tone: _tone = "default",
	isSignedIn = false,
}: {
	tone?: "default" | "on-light";
	isSignedIn?: boolean;
}) {
	const linkClass = "text-ink-roast/75 transition-colors hover:text-ink-roast";
	return (
		<header className="sticky top-0 z-30 border-sand-wash/60 border-b bg-white/85 backdrop-blur-[20px]">
			<div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:px-6">
				<Link className="shrink-0" href="/welcome">
					<BrandLogo />
				</Link>
				<nav className="flex shrink-0 items-center gap-3 text-[14px] sm:gap-6 sm:text-[15px]">
					<Link
						className={`hidden whitespace-nowrap md:inline ${linkClass}`}
						href="/welcome#how-it-works"
					>
						Features
					</Link>
					<Link className={`whitespace-nowrap ${linkClass}`} href="/docs">
						Docs
					</Link>
					<Link className={`whitespace-nowrap ${linkClass}`} href="/pricing">
						Pricing
					</Link>
					<div className="hidden sm:block">
						<LocaleSwitcher className="rounded-[16px] px-3 py-1.5 text-carbon-black" />
					</div>
					<Link
						className={cn(
							buttonVariants({ size: "sm" }),
							"shrink-0 whitespace-nowrap rounded-[84px] border-signal-orange bg-signal-orange px-3.5 text-[14px] text-white hover:border-brand-orange-tint hover:bg-brand-orange-tint hover:text-white sm:px-4 sm:text-[15px]",
						)}
						href={isSignedIn ? "/dashboard" : "/auth"}
					>
						{isSignedIn ? "Dashboard" : "Sign in"}
					</Link>
				</nav>
			</div>
		</header>
	);
}

export function PricingSection() {
	return (
		<section className="mx-auto max-w-[1200px] px-6 py-16" id="pricing">
			<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
				{PRICING_TIERS.map((tier) => (
					<div
						className={cn(
							"flex flex-col justify-between rounded-[16px] p-6",
							tier.highlighted
								? "border border-signal-orange/30 bg-primary/[0.04] shadow-[0_8px_24px_0_rgba(247,59,32,0.1)]"
								: "border border-sand-wash/70 bg-white shadow-[0_-4px_16px_0_rgba(0,0,0,0.04)]",
						)}
						key={tier.name}
					>
						<div>
							<h3
								className={cn(
									"font-display font-medium text-[20px]",
									tier.highlighted ? "text-signal-orange" : "text-ink-roast",
								)}
							>
								{tier.name}
							</h3>
							<div className="mt-4 flex items-baseline gap-1.5">
								<bdi
									className="font-display font-medium text-[clamp(2rem,3vw,2.75rem)] text-ink-roast tabular-nums leading-none"
									dir="ltr"
								>
									{tier.price}
								</bdi>
								<span className="text-[15px] text-muted-foreground">{tier.period}</span>
							</div>
							<p className="mt-2 font-mono text-muted-foreground text-xs">
								{tier.seats}
							</p>
							<p className="mt-3 text-[15px] text-ink-roast/80 leading-[1.45]">
								{tier.description}
							</p>
							<ul className="mt-6 space-y-2.5 border-sand-wash border-t pt-5">
								{tier.features.map((feat) => (
									<li
										className="flex items-start gap-2 text-[14px] text-ink-roast/85"
										key={feat}
									>
										<CheckIcon
											aria-hidden="true"
											className="mt-0.5 size-4 shrink-0 text-signal-orange"
										/>
										<span>{feat}</span>
									</li>
								))}
							</ul>
						</div>
						<Link
							className={cn(
								buttonVariants({
									size: "lg",
									variant: tier.highlighted ? "default" : "outline",
								}),
								"mt-6 w-full rounded-[12px] text-[15px]",
							)}
							href={tier.href}
						>
							{tier.cta}
						</Link>
					</div>
				))}
			</div>
		</section>
	);
}

export function MarketingFooter() {
	return (
		<footer className="border-sand-wash border-t bg-white py-16">
			<div className="mx-auto max-w-[1200px] px-6">
				<div className="grid gap-10 md:grid-cols-12">
					<div className="space-y-4 md:col-span-4">
						<Link className="inline-block" href="/welcome">
							<BrandLogo />
						</Link>
						<p className="max-w-xs text-[15px] text-ink-roast/75 leading-[1.5]">
							Multi-currency expense and reimbursement platform powered by Streamable
							HTTP MCP — zero server-side AI fees.
						</p>
					</div>

					<div className="grid grid-cols-2 gap-8 sm:grid-cols-4 md:col-span-8">
						<div className="space-y-3">
							<p className="font-medium text-[15px] text-ink-roast">Product</p>
							<ul className="space-y-2 text-[14px] text-muted-foreground">
								<li>
									<Link className="hover:text-ink-roast" href="/welcome#how-it-works">
										Features
									</Link>
								</li>
								<li>
									<Link className="hover:text-ink-roast" href="/pricing">
										Pricing
									</Link>
								</li>
								<li>
									<Link className="hover:text-ink-roast" href="/auth">
										Workspace Sign In
									</Link>
								</li>
								<li>
									<Link className="hover:text-ink-roast" href="/pre-spend">
										Pre-Spend Approvals
									</Link>
								</li>
							</ul>
						</div>

						<div className="space-y-3">
							<p className="font-medium text-[15px] text-ink-roast">Developers</p>
							<ul className="space-y-2 text-[14px] text-muted-foreground">
								<li>
									<Link className="hover:text-ink-roast" href="/docs">
										API &amp; MCP Docs
									</Link>
								</li>
								<li>
									<a className="hover:text-ink-roast" href="/llms.txt">
										llms.txt
									</a>
								</li>
								<li>
									<a className="hover:text-ink-roast" href="/.well-known/mcp.json">
										MCP Discovery
									</a>
								</li>
								<li>
									<a
										className="hover:text-ink-roast"
										href="https://github.com/Maheshh-S/reimbursex"
										rel="noopener noreferrer"
										target="_blank"
									>
										GitHub
									</a>
								</li>
							</ul>
						</div>

						<div className="space-y-3">
							<p className="font-medium text-[15px] text-ink-roast">
								Tools &amp; Use Cases
							</p>
							<ul className="space-y-2 text-[14px] text-muted-foreground">
								<li>
									<Link className="hover:text-ink-roast" href="/tools/gstin-validator">
										GSTIN Validator
									</Link>
								</li>
								<li>
									<Link
										className="hover:text-ink-roast"
										href="/tools/fx-expense-calculator"
									>
										FX Calculator
									</Link>
								</li>
								<li>
									<Link className="hover:text-ink-roast" href="/solutions/startups">
										For Startups
									</Link>
								</li>
								<li>
									<Link
										className="hover:text-ink-roast"
										href="/compare/replevy-vs-expensify"
									>
										Replevy vs Expensify
									</Link>
								</li>
							</ul>
						</div>

						<div className="space-y-3">
							<p className="font-medium text-[15px] text-ink-roast">Company</p>
							<ul className="space-y-2 text-[14px] text-muted-foreground">
								<li>
									<Link className="hover:text-ink-roast" href="/about">
										About
									</Link>
								</li>
								<li>
									<Link className="hover:text-ink-roast" href="/contact">
										Contact
									</Link>
								</li>
								<li>
									<Link className="hover:text-ink-roast" href="/legal/privacy-policy">
										Privacy Policy
									</Link>
								</li>
								<li>
									<Link className="hover:text-ink-roast" href="/legal/terms-of-use">
										Terms of Use
									</Link>
								</li>
							</ul>
						</div>
					</div>
				</div>

				<div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-sand-wash border-t pt-6 text-[13px] text-muted-foreground">
					<p>Built in Mysuru, Karnataka · Replevy Expense OS</p>
					<p>30+ Currencies · 7 Languages · 13 MCP Tools</p>
				</div>
			</div>
		</footer>
	);
}

export function MarketingLanding({
	isSignedIn = false,
}: {
	isSignedIn?: boolean;
} = {}) {
	const [fxIdx, setFxIdx] = useState(0);
	const [mcpIdx, setMcpIdx] = useState(0);
	const [stageIdx, setStageIdx] = useState(0);

	const activeFx = FX_SAMPLES[fxIdx] ?? FX_SAMPLES[0];
	const activeMcp = MCP_DEMOS[mcpIdx] ?? MCP_DEMOS[0];
	const activeStage = LIFECYCLE_STAGES[stageIdx] ?? LIFECYCLE_STAGES[0];

	return (
		<div className="min-h-screen bg-white text-foreground" lang="en">
			<script
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD schema
				dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
				type="application/ld+json"
			/>
			<MarketingNavbar isSignedIn={isSignedIn} tone="on-light" />

			<main id="main">
				<MarketingHero />

				{/* 1. Interactive Product Bento */}
				<section className="px-6 py-20" id="how-it-works">
					<div className="mx-auto max-w-[1200px]">
						<SectionReveal>
							<div className="flex flex-wrap items-end justify-between gap-6">
								<h2 className="max-w-2xl font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
									Built for global spend.{" "}
									<span className="text-signal-orange">Ready for audit.</span>
								</h2>
								<p className="max-w-md text-[15px] text-ink-roast/75 leading-[1.5]">
									Every claim moves cleanly from receipt capture to verified payout
									without spreadsheets or hidden AI markups.
								</p>
							</div>
						</SectionReveal>

						<div className="mt-12 grid gap-5 md:grid-cols-3">
							{/* Card 1: Interactive Live FX */}
							<SectionReveal delay={0.05}>
								<div className="flex h-full flex-col justify-between rounded-[16px] bg-[#fb2d54]/[0.06] p-6">
									<div>
										<div className="flex items-center justify-between">
											<span className="font-medium text-[#fb2d54] text-[15px]">
												Live FX Lock
											</span>
											<GlobeIcon className="size-4 text-[#fb2d54]" />
										</div>
										<h3 className="mt-4 font-display font-medium text-[20px] text-ink-roast">
											File in 30+ currencies
										</h3>
										<p className="mt-2 text-[15px] text-ink-roast/75 leading-[1.45]">
											Convert foreign receipts at live ECB/FX rates locked permanently at
											submission.
										</p>
									</div>

									<div className="mt-6 rounded-[14px] bg-white p-4 shadow-[0_-4px_16px_0_rgba(0,0,0,0.04)]">
										<div className="flex gap-1.5">
											{FX_SAMPLES.map((sample, idx) => (
												<button
													className={cn(
														"rounded-[8px] px-2.5 py-1 font-mono text-xs transition-colors",
														idx === fxIdx
															? "bg-[#fb2d54] font-medium text-white"
															: "bg-primary/[0.05] text-ink-roast hover:bg-primary/[0.1]",
													)}
													key={sample.code}
													onClick={() => setFxIdx(idx)}
													type="button"
												>
													{sample.code}
												</button>
											))}
										</div>
										{activeFx && (
											<div className="mt-3 flex items-baseline justify-between font-mono text-sm">
												<span className="text-muted-foreground">
													{activeFx.orig} @ ₹{activeFx.rate}
												</span>
												<span className="font-medium text-ink-roast">{activeFx.inr}</span>
											</div>
										)}
									</div>
								</div>
							</SectionReveal>

							{/* Card 2: Cost Centres & Policy Guardrails */}
							<SectionReveal delay={0.1}>
								<div className="flex h-full flex-col justify-between rounded-[16px] bg-[#bcffbb]/45 p-6">
									<div>
										<div className="flex items-center justify-between">
											<span className="font-medium text-[#177842] text-[15px]">
												Policy Guardrails
											</span>
											<ShieldCheckIcon className="size-4 text-[#177842]" />
										</div>
										<h3 className="mt-4 font-display font-medium text-[20px] text-ink-roast">
											Budget caps &amp; GSTIN checks
										</h3>
										<p className="mt-2 text-[15px] text-ink-roast/75 leading-[1.45]">
											Catch duplicate claims, enforce receipt thresholds, and validate
											15-digit GSTINs automatically.
										</p>
									</div>

									<div className="mt-6 space-y-3 rounded-[14px] bg-white p-4 shadow-[0_-4px_16px_0_rgba(0,0,0,0.04)]">
										<div className="flex items-center justify-between text-xs">
											<span className="font-medium text-ink-roast">Vistara Fest Cap</span>
											<span className="font-mono text-muted-foreground">
												₹34,000 / ₹50,000
											</span>
										</div>
										<div className="h-2 w-full overflow-hidden rounded-full bg-sand-wash">
											<div className="h-full w-[68%] rounded-full bg-[#34c771]" />
										</div>
										<div className="flex items-center gap-1.5 font-mono text-[#177842] text-xs">
											<CheckCircle2Icon className="size-3.5" />
											<span>GSTIN 29AAGCV4390M1ZL · Valid</span>
										</div>
									</div>
								</div>
							</SectionReveal>

							{/* Card 3: Instant UPI QR & UTR Settlement */}
							<SectionReveal delay={0.15}>
								<div className="flex h-full flex-col justify-between rounded-[16px] bg-[#477ee9]/[0.08] p-6">
									<div>
										<div className="flex items-center justify-between">
											<span className="font-medium text-[#477ee9] text-[15px]">
												Instant Settlement
											</span>
											<QrCodeIcon className="size-4 text-[#477ee9]" />
										</div>
										<h3 className="mt-4 font-display font-medium text-[20px] text-ink-roast">
											UPI QR &amp; UTR ledger
										</h3>
										<p className="mt-2 text-[15px] text-ink-roast/75 leading-[1.45]">
											Scan payee UPI QR codes generated from sealed bank details and log
											UTR payout references.
										</p>
									</div>

									<div className="mt-6 space-y-2 rounded-[14px] bg-white p-4 shadow-[0_-4px_16px_0_rgba(0,0,0,0.04)]">
										<div className="flex items-center justify-between text-xs">
											<span className="font-medium text-ink-roast">Meera Nair</span>
											<span className="rounded-full bg-[#477ee9]/10 px-2 py-0.5 font-mono text-[#477ee9]">
												PAID
											</span>
										</div>
										<p className="font-mono text-muted-foreground text-xs">
											meeranair@okhdfcbank
										</p>
										<div className="flex items-baseline justify-between border-sand-wash border-t pt-2 font-mono text-xs">
											<span className="text-muted-foreground">UTR 43291820411</span>
											<span className="font-medium text-ink-roast">₹4,200.00</span>
										</div>
									</div>
								</div>
							</SectionReveal>
						</div>
					</div>
				</section>

				{/* 2. Interactive MCP Agent Showcase */}
				<section className="bg-ink-roast px-6 py-24 text-white">
					<div className="mx-auto max-w-[1200px]">
						<SectionReveal>
							<div className="grid items-start gap-12 lg:grid-cols-12">
								<div className="space-y-6 lg:col-span-5">
									<h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.03] tracking-[-0.01em]">
										Runs on Claude, Cursor &amp; ChatGPT.{" "}
										<span className="text-signal-orange">Zero AI inside.</span>
									</h2>
									<p className="text-[16px] text-white/80 leading-[1.55]">
										Connect any AI agent in seconds via Universal Browser Device Auth.
										Your team brings their existing AI client — Replevy exposes 13 typed
										Streamable HTTP MCP tools with zero AI markup.
									</p>
									<div className="flex flex-wrap gap-3 pt-2">
										<Link
											className={cn(
												buttonVariants({ size: "lg" }),
												"rounded-[12px] bg-signal-orange px-5 text-[15px] text-white hover:bg-brand-orange-tint",
											)}
											href="/auth"
										>
											Connect AI in workspace
											<ArrowRightIcon className="size-4" />
										</Link>
										<Link
											className="inline-flex items-center rounded-[12px] border border-white/20 px-4 py-2.5 font-medium text-[15px] text-white transition-colors hover:bg-white/10"
											href="/docs"
										>
											Read MCP Docs
										</Link>
									</div>
								</div>

								<div className="rounded-[16px] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md sm:p-6 lg:col-span-7">
									<div className="flex flex-wrap gap-2 border-white/10 border-b pb-4">
										{MCP_DEMOS.map((demo, idx) => (
											<button
												className={cn(
													"rounded-[10px] px-3 py-1.5 font-medium text-xs transition-colors",
													idx === mcpIdx
														? "bg-signal-orange text-white"
														: "bg-white/5 text-white/75 hover:bg-white/10 hover:text-white",
												)}
												key={demo.id}
												onClick={() => setMcpIdx(idx)}
												type="button"
											>
												{demo.tab}
											</button>
										))}
									</div>

									{activeMcp && (
										<AnimatePresence mode="wait">
											<motion.div
												animate={{ opacity: 1, y: 0 }}
												className="mt-5 space-y-4"
												exit={{ opacity: 0, y: -4 }}
												initial={{ opacity: 0, y: 6 }}
												key={activeMcp.id}
												transition={{ duration: 0.18 }}
											>
												<div className="rounded-[12px] bg-black/25 p-4">
													<p className="font-mono text-white/50 text-xs">USER PROMPT</p>
													<p className="mt-1.5 text-[15px] text-white leading-relaxed">
														“{activeMcp.prompt}”
													</p>
												</div>

												<div className="flex items-center gap-2 font-mono text-signal-orange text-xs">
													<TerminalIcon className="size-3.5 shrink-0" />
													<span className="truncate">{activeMcp.tool}</span>
												</div>

												<div className="rounded-[12px] border border-emerald-green/30 bg-emerald-green/10 p-4">
													<p className="font-medium text-emerald-green text-sm">
														{activeMcp.resultTitle}
													</p>
													<ul className="mt-2 space-y-1 font-mono text-white/85 text-xs">
														{activeMcp.resultMeta.map((line) => (
															<li key={line}>• {line}</li>
														))}
													</ul>
												</div>
											</motion.div>
										</AnimatePresence>
									)}
								</div>
							</div>
						</SectionReveal>
					</div>
				</section>

				{/* 3. Interactive 4-Stage Lifecycle */}
				<section className="mx-auto max-w-[1200px] px-6 py-24">
					<SectionReveal>
						<h2 className="max-w-2xl font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
							Every step verified,{" "}
							<span className="text-signal-orange">never altered.</span>
						</h2>
					</SectionReveal>

					<div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
						<div className="space-y-3 lg:col-span-6">
							{LIFECYCLE_STAGES.map((stage, idx) => {
								const active = idx === stageIdx;
								return (
									<button
										className={cn(
											"w-full rounded-[16px] p-5 text-left transition-all",
											active
												? "bg-primary/[0.06] shadow-[0_-4px_16px_0_rgba(247,59,32,0.06)]"
												: "bg-white hover:bg-primary/[0.03]",
										)}
										key={stage.id}
										onClick={() => setStageIdx(idx)}
										type="button"
									>
										<div className="flex items-center justify-between gap-4">
											<span className="font-display font-medium text-[20px] text-ink-roast">
												{stage.title}
											</span>
											<span
												className={cn(
													"font-mono text-xs",
													active
														? "font-medium text-signal-orange"
														: "text-muted-foreground",
												)}
											>
												{stage.step}
											</span>
										</div>
										<p className="mt-2 text-[15px] text-ink-roast/75 leading-[1.45]">
											{stage.summary}
										</p>
									</button>
								);
							})}
						</div>

						<div className="rounded-[16px] bg-citrus-wash p-6 sm:p-8 lg:col-span-6">
							{activeStage && (
								<AnimatePresence mode="wait">
									<motion.div
										animate={{ opacity: 1, y: 0 }}
										className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]"
										exit={{ opacity: 0, y: -4 }}
										initial={{ opacity: 0, y: 6 }}
										key={activeStage.id}
										transition={{ duration: 0.18 }}
									>
										<div className="flex items-center justify-between gap-4 border-sand-wash border-b pb-4">
											<p className="font-display font-medium text-[18px] text-ink-roast">
												{activeStage.title}
											</p>
											<span className="rounded-full bg-primary/[0.08] px-2.5 py-0.5 font-mono text-[11px] text-signal-orange">
												{activeStage.badge}
											</span>
										</div>
										<dl className="mt-5 space-y-4 font-mono text-sm">
											{activeStage.rows.map((row) => (
												<div
													className="flex items-baseline justify-between gap-4 border-sand-wash/70 border-b pb-3 last:border-b-0 last:pb-0"
													key={row.label}
												>
													<dt className="text-muted-foreground text-xs">{row.label}</dt>
													<dd className="text-right font-medium text-ink-roast text-xs sm:text-sm">
														{row.value}
													</dd>
												</div>
											))}
										</dl>
										<div className="mt-6 flex items-center gap-2 border-sand-wash border-t pt-4 text-muted-foreground text-xs">
											<LockIcon className="size-3.5 text-signal-orange" />
											<span>Cryptographically signed &amp; scoped per organization</span>
										</div>
									</motion.div>
								</AnimatePresence>
							)}
						</div>
					</div>
				</section>

				{/* 4. Global Languages & Currencies Strip */}
				<section className="border-sand-wash border-y bg-primary/[0.03] px-6 py-14">
					<div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 md:flex-row md:items-center">
						<div>
							<h3 className="font-display font-medium text-[20px] text-ink-roast">
								Seven languages, including Arabic RTL.
							</h3>
							<p className="mt-1 text-[15px] text-muted-foreground">
								Switch workspace language and display currency live from the header.
							</p>
						</div>
						<div className="flex flex-wrap gap-2">
							{SUPPORTED_LOCALES.map((loc) => (
								<span
									className="rounded-[10px] border border-sand-wash bg-white px-3 py-1.5 font-mono text-ink-roast text-xs"
									key={loc.code}
								>
									{loc.code} · {loc.name}
								</span>
							))}
						</div>
					</div>
				</section>

				{/* 5. Pricing */}
				<section className="bg-white px-6 pt-20 pb-8" id="pricing-preview">
					<div className="mx-auto max-w-[1200px]">
						<SectionReveal>
							<div className="flex flex-wrap items-end justify-between gap-6">
								<h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
									Pay for seats.{" "}
									<span className="text-signal-orange">Nothing else.</span>
								</h2>
								<Link
									className="inline-flex items-center gap-2 rounded-[8px] p-2 font-medium text-[15px] text-signal-orange hover:bg-primary/[0.05]"
									href="/pricing"
								>
									Full pricing details
									<ArrowRightIcon aria-hidden="true" className="size-4" />
								</Link>
							</div>
						</SectionReveal>
					</div>
					<PricingSection />
				</section>

				{/* 6. FAQ */}
				<section className="mx-auto max-w-[1200px] px-6 py-20" id="faq">
					<SectionReveal>
						<h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
							Questions, <span className="text-signal-orange">answered.</span>
						</h2>
					</SectionReveal>
					<div className="mt-10 divide-y divide-sand-wash border-sand-wash border-y">
						{FAQ_ITEMS.map((item) => (
							<details className="group py-6" key={item.question}>
								<summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 [&::-webkit-details-marker]:hidden">
									<span className="font-display font-medium text-[20px] text-ink-roast leading-[1.3]">
										{item.question}
									</span>
									<span
										aria-hidden="true"
										className="font-mono text-[20px] text-signal-orange transition-transform group-open:rotate-45"
									>
										+
									</span>
								</summary>
								<p className="mt-4 max-w-2xl text-[15px] text-ink-roast/80 leading-[1.55]">
									{item.answer}
								</p>
							</details>
						))}
					</div>
				</section>

				{/* 7. Closing CTA band */}
				<section className="bg-signal-orange px-6 py-20">
					<div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-8 md:flex-row md:items-end">
						<div>
							<h2 className="max-w-2xl font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-white leading-[1.02] tracking-[-0.01em]">
								Keep the record. Leave the chasing.
							</h2>
							<p className="mt-4 max-w-xl text-[20px] text-white/90 leading-[1.4]">
								Start free — launch your workspace in minutes with 10 free seats and
								full MCP access.
							</p>
						</div>
						<Link
							className={cn(
								buttonVariants({ size: "lg" }),
								"shrink-0 rounded-[12px] border-white bg-white px-6 py-3 font-medium text-[15px] text-signal-orange hover:border-white/90 hover:bg-white/90 hover:text-signal-orange",
							)}
							href="/auth"
						>
							Start free workspace
							<ArrowRightIcon className="size-4" />
						</Link>
					</div>
				</section>
			</main>

			<MarketingFooter />
		</div>
	);
}
