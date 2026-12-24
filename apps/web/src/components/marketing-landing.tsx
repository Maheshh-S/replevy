"use client";

import { buttonVariants } from "@reimbursex/ui";
import {
	ArrowRightIcon,
	CheckIcon,
	LockIcon,
	ReceiptIcon,
	ShieldCheckIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MarketingHero } from "@/components/marketing-hero";
import {
	AnimatedEdgeTransition,
	ExpandingPanelSection,
	FullscreenTakeoverSection,
	PushbackSection,
	SeamlessBlendDivider,
	SharedClaimBridge,
	TypographyZoomSection,
} from "@/components/scroll/scroll-transitions";
import { cn } from "@/lib/utils";

const PRICING_TIERS = [
	{
		name: "Starter",
		price: "₹0",
		period: "/month",
		seats: "Up to 10 members",
		description: "For student clubs, fests, and teams finding their footing.",
		features: [
			"Unlimited INR expense reports",
			"Receipt uploads and previews",
			"Cost centre tracking",
			"Full report history",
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
		description: "For small finance teams that review claims every week.",
		features: [
			"Everything in Starter",
			"Cost centre budgets with caps",
			"Duplicate claim and GSTIN checks",
			"Slack and Discord alerts",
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
		description: "For organizations with several departments and approvers.",
		features: [
			"Everything in Growth",
			"Domain auto-join for your team",
			"Reimbursement tracking to paid",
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
		description: "For multi-club campuses and multi-department organizations.",
		features: [
			"Everything in Business",
			"Higher API and integration limits",
			"Sealed submission snapshots",
			"Priority onboarding",
		],
		cta: "Talk to us",
		href: "/contact",
		highlighted: false,
	},
];

export function MarketingNavbar({
	tone: _tone = "default",
}: {
	/**
	 * v2b: "on-light" is the landing nav (white chrome, Signal Orange
	 * Sign-in pill). Default is unchanged for every other marketing page.
	 * The retired v2 "on-dark" tone was removed with the light flip.
	 */
	tone?: "default" | "on-light";
}) {
	const linkClass =
		"text-muted-foreground transition-colors hover:text-foreground";
	return (
		<header className="sticky top-0 z-30 bg-white/85 backdrop-blur-[20px]">
			<div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
				<Link href="/welcome">
					<BrandLogo />
				</Link>
				<nav className="flex items-center gap-5 text-[15px] sm:gap-7">
					<Link
						className={`hidden sm:inline ${linkClass}`}
						href="/welcome#how-it-works"
					>
						Features
					</Link>
					<Link className={linkClass} href="/docs">
						Docs
					</Link>
					<Link className={linkClass} href="/pricing">
						Pricing
					</Link>
					<LocaleSwitcher className="hidden rounded-[16px] px-3 py-1.5 text-carbon-black md:inline-flex" />
					<Link
						className={cn(
							buttonVariants({ size: "sm" }),
							"rounded-[84px] border-signal-orange bg-signal-orange px-4 text-[15px] text-white hover:border-brand-orange-tint hover:bg-brand-orange-tint hover:text-white",
						)}
						href="/auth"
					>
						Sign in
					</Link>
				</nav>
			</div>
		</header>
	);
}

export function PricingSection() {
	return (
		<section className="mx-auto max-w-[1200px] px-6 pb-20" id="pricing">
			<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
				{PRICING_TIERS.map((tier) => (
					<div
						className={`flex flex-col justify-between rounded-[16px] p-6 ${
							tier.highlighted
								? "bg-primary/[0.05] shadow-[0_8px_24px_0_rgba(247,59,32,0.1)]"
								: "bg-white shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]"
						}`}
						key={tier.name}
					>
						<div>
							<h3
								className={`font-medium text-[33px] leading-[1.2] tracking-[0.01em] ${
									tier.highlighted ? "text-signal-orange" : "text-ink-roast"
								}`}
							>
								{tier.name}
							</h3>
							<div className="mt-5 flex items-baseline gap-1.5">
								<bdi
									className="font-medium text-[44px] text-ink-roast tabular-nums leading-[1.1] tracking-[0.01em]"
									dir="ltr"
								>
									{tier.price}
								</bdi>
								<span className="text-muted-foreground text-xs">{tier.period}</span>
							</div>
							<p className="mt-3 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
								<bdi dir="ltr">{tier.seats}</bdi>
							</p>
							<p className="mt-3 text-muted-foreground text-sm leading-relaxed">
								{tier.description}
							</p>
							<ul className="mt-6 divide-y divide-border border-border border-y">
								{tier.features.map((feat) => (
									<li className="flex items-start gap-2 py-2 text-sm" key={feat}>
										<CheckIcon
											aria-hidden="true"
											className="mt-0.5 size-4 shrink-0 text-muted-foreground"
										/>
										<span>{feat}</span>
									</li>
								))}
							</ul>
						</div>
						<Link
							className={
								tier.highlighted
									? cn(
											buttonVariants({ size: "lg" }),
											"mt-6 w-full border-signal-orange bg-signal-orange text-white hover:border-signal-orange/85 hover:bg-signal-orange/90 hover:text-white",
										)
									: buttonVariants({
											className: "mt-6 w-full",
											size: "lg",
											variant: "outline",
										})
							}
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
			keywords:
				"Replevy, expense management, MCP server, multi-currency expense reports, cost centre budgets, GSTIN verification",
			featureList: [
				"13-tool Streamable HTTP MCP server for Claude, Cursor, and ChatGPT",
				"Multi-currency conversion across 30+ currencies fixed at submission",
				"Seven languages including Arabic RTL",
				"Pre-spend approvals, cost centre budgets, and duplicate / GSTIN checks",
				"AES-256-GCM encrypted bank details sealed at submission",
				"UPI QR settlements and revocable audit share links",
			],
			offers: [
				{
					"@type": "Offer",
					name: "Starter",
					price: "0",
					priceCurrency: "INR",
				},
				{
					"@type": "Offer",
					name: "Growth",
					price: "999",
					priceCurrency: "INR",
				},
				{
					"@type": "Offer",
					name: "Business",
					price: "2499",
					priceCurrency: "INR",
				},
				{
					"@type": "Offer",
					name: "Scale",
					price: "6999",
					priceCurrency: "INR",
				},
			],
		},
		{
			"@type": "Organization",
			name: "Replevy",
			url: "https://reimbursex.maheshs.tech",
			email: "maheshdotwork@gmail.com",
			sameAs: ["https://github.com/Maheshh-S/reimbursex"],
			contactPoint: {
				"@type": "ContactPoint",
				contactType: "customer support",
				email: "maheshdotwork@gmail.com",
				availableLanguage: [
					"English",
					"Hindi",
					"German",
					"Spanish",
					"French",
					"Japanese",
					"Arabic",
				],
			},
			address: {
				"@type": "PostalAddress",
				addressLocality: "Mysuru",
				addressRegion: "Karnataka",
				addressCountry: "IN",
			},
		},
		{
			"@type": "FAQPage",
			mainEntity: FAQ_ITEMS.map((item) => ({
				"@type": "Question",
				name: item.question,
				acceptedAnswer: {
					"@type": "Answer",
					text: item.answer,
				},
			})),
		},
	],
};

const HOW_IT_WORKS = [
	{
		step: "01",
		category: "Exchange & File",
		title: "File in any currency",
		body:
			"Employees add receipts in 30+ currencies, attach GST bills, and assign a cost centre.",
		tileClass: "bg-[#fb2d54]/[0.07]",
		accentClass: "text-[#fb2d54]",
	},
	{
		step: "02",
		category: "Add & Guard",
		title: "Managers review",
		body:
			"Approvers see the claim, policy guardrails, and full attribution — then accept, reject, or revise.",
		tileClass: "bg-[#bcffbb]/40",
		accentClass: "text-[#34c771]",
	},
	{
		step: "03",
		category: "Send & Settle",
		title: "Instant UPI & books",
		body:
			"Finance settles approved claims via UPI QR or bank UTR and keeps one immutable audit record.",
		tileClass: "bg-[#477ee9]/[0.08]",
		accentClass: "text-[#477ee9]",
	},
];

const AUDIT_ROWS = [
	{ actor: "ANANYA R", action: "SUBMITTED", ref: "#128", when: "09:41" },
	{ actor: "ROHAN K", action: "ACCEPTED", ref: "#127", when: "11:02" },
	{ actor: "MEERA S", action: "MARKED PAID", ref: "#126", when: "16:20" },
];

export function MarketingFooter() {
	return (
		<footer className="border-border border-t bg-white py-12 text-xs">
			<div className="mx-auto max-w-page px-6">
				<div className="flex flex-wrap items-baseline justify-between gap-6">
					<div>
						<p className="inline-flex items-center gap-2 font-medium text-base text-ink-roast tracking-tight">
							<span className="size-2 rounded-full bg-signal-orange" />
							Replevy
						</p>
						<p className="mt-2 font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
							<bdi dir="ltr">
								Expense &amp; reimbursement platform — Zero AI inside
							</bdi>
						</p>
					</div>
					<nav
						aria-label="Footer"
						className="flex flex-wrap gap-x-5 gap-y-2 text-muted-foreground"
					>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/about"
						>
							About
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/docs"
						>
							API &amp; MCP Docs
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/pricing"
						>
							Pricing
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/tools/gstin-validator"
						>
							GSTIN Validator
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/tools/fx-expense-calculator"
						>
							FX Calculator
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/compare/replevy-vs-expensify"
						>
							vs Expensify
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/solutions/startups"
						>
							For Startups
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/contact"
						>
							Contact
						</Link>
						<a
							className="underline underline-offset-4 hover:text-foreground"
							href="/llms.txt"
						>
							llms.txt
						</a>
						<a
							className="underline underline-offset-4 hover:text-foreground"
							href="https://github.com/Maheshh-S/reimbursex"
							rel="noopener noreferrer"
							target="_blank"
						>
							GitHub
						</a>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/legal/privacy-policy"
						>
							Privacy
						</Link>
						<Link
							className="underline underline-offset-4 hover:text-foreground"
							href="/legal/terms-of-use"
						>
							Terms
						</Link>
					</nav>
				</div>
				<p className="mt-8 border-sand-wash border-t pt-6 font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
					<bdi dir="ltr">
						Replevy · Built for startups, campuses, and distributed finance teams
					</bdi>
				</p>
			</div>
		</footer>
	);
}

export function MarketingLanding() {
	// Scroll reveals (DESIGN-DIRECTION-v2 §5): 600ms, fire once. Reduced
	// motion collapses these via the global CSS override in globals.css.
	useEffect(() => {
		const elements = document.querySelectorAll(".scroll-reveal");
		if (!("IntersectionObserver" in window)) {
			elements.forEach((el) => {
				el.classList.add("is-visible");
			});
			return;
		}
		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting) {
						entry.target.classList.add("is-visible");
						observer.unobserve(entry.target);
					}
				}
			},
			{ threshold: 0.15 },
		);
		elements.forEach((el) => {
			observer.observe(el);
		});
		return () => observer.disconnect();
	}, []);

	return (
		// The marketing copy is written in English and is not routed through the
		// message catalogue yet: naming that keeps the page's language honest
		// under a locale like Arabic (WCAG 3.1.1), whichever way the page is read.
		<div className="min-h-screen bg-white text-foreground" lang="en">
			<script
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD schema
				dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
				type="application/ld+json"
			/>
			<MarketingNavbar tone="on-light" />

			<main id="main">
				<MarketingHero />

				{/* 1. Animated Edge: diagonal seam slicing out of the hero */}
				<AnimatedEdgeTransition>
					<section className="bg-white px-6 py-20" id="how-it-works">
						<div className="mx-auto max-w-[1200px]">
							<h2 className="scroll-reveal font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
								Three steps. <span className="text-signal-orange">One record.</span>
							</h2>
							<div className="mt-12 grid gap-4 md:grid-cols-3">
								{HOW_IT_WORKS.map((step) => (
									<div
										className={`scroll-reveal rounded-[16px] p-6 text-ink-roast ${step.tileClass}`}
										key={step.step}
									>
										<div className="flex items-center justify-between">
											<p className={`font-medium text-[15px] ${step.accentClass}`}>
												<bdi dir="ltr">{step.category}</bdi>
											</p>
											<p className="font-mono text-[15px] text-ink-roast/55">
												<bdi dir="ltr">{step.step}</bdi>
											</p>
										</div>
										<h3 className="mt-12 font-display font-medium text-[20px] leading-[1.25]">
											{step.title}
										</h3>
										<p className="mt-3 text-[15px] text-ink-roast/80 leading-[1.5]">
											{step.body}
										</p>
									</div>
								))}
							</div>
						</div>
					</section>
				</AnimatedEdgeTransition>

				{/* 3. Expanding Panel: MCP Agent Filing ("Zero AI inside") */}
				<ExpandingPanelSection>
					<section className="bg-ink-roast px-6 py-24 text-white">
						<div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-12">
							<div className="lg:col-span-7">
								<h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02] tracking-[-0.01em]">
									Runs on Claude, Cursor &amp; ChatGPT.{" "}
									<span className="text-signal-orange">Zero AI inside.</span>
								</h2>
								<p className="mt-6 max-w-xl text-[20px] text-white/80 leading-[1.4]">
									Connect any agent in one click via Universal Browser Device Auth and 13
									typed Streamable HTTP MCP tools.
								</p>
							</div>
							<div className="rounded-[16px] bg-white/10 p-6 backdrop-blur-md lg:col-span-5">
								<p className="font-mono text-[15px] text-signal-orange">
									POST /api/mcp
								</p>
								<ul className="mt-4 space-y-2.5 font-mono text-[15px] text-white/90">
									<li>01 · create_expense_report</li>
									<li>02 · add_expense_to_report</li>
									<li>03 · audit_pending_claims</li>
									<li>04 · review_expense_report</li>
								</ul>
							</div>
						</div>
					</section>
				</ExpandingPanelSection>

				{/* 4. Typography Zoom: Global Multi-Currency & 7 Languages */}
				<TypographyZoomSection
					headline="30+ Currencies"
					subline="7 languages · Live ECB/FX rates locked at submission"
				/>

				{/* 5. Pushback Effect + 2. Shared Elements Bridge: Banking -> Audit */}
				<PushbackSection>
					<section className="mx-auto max-w-[1200px] px-6 py-20">
						<div className="grid items-center gap-10 lg:grid-cols-2">
							<div className="scroll-reveal">
								<h3 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
									Sealed at <span className="text-signal-orange">submission.</span>
								</h3>
								<p className="mt-5 max-w-md text-[15px] text-ink-roast/80 leading-[1.5]">
									Bank details are encrypted at rest, then frozen into the report the
									moment it is submitted — so an approved figure can never change
									afterward.
								</p>
								<p className="mt-6 flex items-center gap-2 text-[15px] text-signal-orange">
									<LockIcon aria-hidden="true" className="size-4 text-signal-orange" />
									<Link
										className="rounded-[8px] p-1 underline underline-offset-4 hover:bg-primary/[0.05]"
										href="/legal/privacy-policy"
									>
										How your data is handled
									</Link>
								</p>
							</div>
							<SharedClaimBridge>
								<div className="rounded-[16px] bg-citrus-wash p-8">
									<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
										<p className="font-mono text-[15px] text-muted-foreground">
											<bdi dir="ltr">Report #128 — Banking snapshot</bdi>
										</p>
										<dl className="mt-6 space-y-4 font-mono text-[15px] text-ink-roast">
											<div className="flex items-baseline justify-between gap-4 border-sand-wash border-b pb-3">
												<dt className="text-muted-foreground">Account holder</dt>
												<dd>
													<bdi dir="ltr">A. Rao</bdi>
												</dd>
											</div>
											<div className="flex items-baseline justify-between gap-4 border-sand-wash border-b pb-3">
												<dt className="text-muted-foreground">Status</dt>
												<dd className="text-emerald-green">
													<bdi dir="ltr">Sealed</bdi>
												</dd>
											</div>
											<div className="flex items-baseline justify-between gap-4">
												<dt className="text-muted-foreground">Sealed at</dt>
												<dd>
													<bdi dir="ltr">Submission · 09:41 IST</bdi>
												</dd>
											</div>
										</dl>
									</div>
								</div>
							</SharedClaimBridge>
						</div>
					</section>
				</PushbackSection>

				{/* Audit Trail gliding in below Pushback */}
				<section className="relative z-20 mx-auto max-w-[1200px] bg-white px-6 py-20">
					<div className="grid items-center gap-10 lg:grid-cols-2">
						<div className="scroll-reveal order-2 rounded-[16px] bg-white p-8 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)] lg:order-1">
							<p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
								<bdi dir="ltr">Audit trail — Report #128</bdi>
							</p>
							<ul className="mt-6 divide-y divide-sand-wash font-mono text-ink-roast text-sm">
								{AUDIT_ROWS.map((row) => (
									<li
										className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3"
										key={`${row.ref}-${row.action}`}
									>
										<bdi dir="ltr">
											<span className="text-muted-foreground">{row.actor}</span>
											<span className="text-muted-foreground"> · </span>
											<span>{row.action}</span>
											<span className="text-muted-foreground"> · </span>
											<span>{row.ref}</span>
											<span className="text-muted-foreground"> · </span>
											<span className="tabular-nums">{row.when}</span>
										</bdi>
									</li>
								))}
							</ul>
							<p className="mt-4 flex items-center gap-2 text-muted-foreground text-sm">
								<ShieldCheckIcon
									aria-hidden="true"
									className="size-4 text-signal-orange"
								/>
								Every action on the record, attributed.
							</p>
						</div>
						<div className="scroll-reveal order-1 lg:order-2">
							<h3 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
								Who touched it, <span className="text-signal-orange">and when.</span>
							</h3>
							<p className="mt-5 max-w-md text-[15px] text-ink-roast/80 leading-[1.5]">
								Submitted, approved, revised, paid — each step is named with who did it
								and when. Approvers see the claim, the receipts and the whole history
								before they decide; finance keeps one exact record.
							</p>
							<p className="mt-6 flex items-center gap-2 text-ink-roast text-sm">
								<ReceiptIcon aria-hidden="true" className="size-4 text-signal-orange" />
								Receipts that open in place, beside their expense.
							</p>
						</div>
					</div>
				</section>

				{/* 6. Full-Screen Takeover: Live Ledger Showcase before Pricing */}
				<FullscreenTakeoverSection>
					<section className="bg-linen-blush px-6 py-20">
						<div className="mx-auto max-w-[1200px]">
							<div className="flex flex-wrap items-end justify-between gap-6">
								<h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
									One ledger.{" "}
									<span className="text-signal-orange">Zero spreadsheets.</span>
								</h2>
								<Link
									className="inline-flex items-center gap-2 font-medium text-[15px] text-signal-orange underline underline-offset-4"
									href="/auth"
								>
									Try live demo workspace
									<ArrowRightIcon className="size-4" />
								</Link>
							</div>
							<div className="mt-10 grid gap-4 sm:grid-cols-3">
								<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
									<p className="font-mono text-[15px] text-muted-foreground">
										USD → INR Live FX
									</p>
									<p className="mt-3 font-display font-medium text-[20px] text-ink-roast">
										$49.00 → ₹4,140.50
									</p>
								</div>
								<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
									<p className="font-mono text-[15px] text-muted-foreground">
										GSTIN Mod-36 Guard
									</p>
									<p className="mt-3 font-display font-medium text-[20px] text-emerald-green">
										Verified · No duplicates
									</p>
								</div>
								<div className="rounded-[16px] bg-white p-6 shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
									<p className="font-mono text-[15px] text-muted-foreground">
										Settlement
									</p>
									<p className="mt-3 font-display font-medium text-[20px] text-cobalt-blue">
										Instant UPI QR &amp; UTR
									</p>
								</div>
							</div>
						</div>
					</section>
				</FullscreenTakeoverSection>

				{/* 7. Seamless Blend */}
				<SeamlessBlendDivider />

				{/* Pricing preview */}
				<section className="bg-white px-6 py-20" id="pricing-preview">
					<div className="mx-auto max-w-[1200px]">
						<div className="scroll-reveal flex flex-wrap items-end justify-between gap-6">
							<h2 className="font-display font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-ink-roast leading-[1.05] tracking-[-0.01em]">
								Pay for seats. <span className="text-signal-orange">Nothing else.</span>
							</h2>
							<Link
								className="inline-flex items-center gap-2 rounded-[8px] p-2 font-medium text-[15px] text-signal-orange hover:bg-primary/[0.05]"
								href="/pricing"
							>
								See pricing
								<ArrowRightIcon aria-hidden="true" className="size-4" />
							</Link>
						</div>
						<ul className="mt-12 divide-y divide-sand-wash border-sand-wash border-y">
							{PRICING_TIERS.map((tier) => (
								<li
									className="scroll-reveal flex flex-wrap items-baseline gap-x-8 gap-y-2 py-5"
									key={tier.name}
								>
									<span
										className={`font-medium text-[28px] tracking-[0.01em] ${
											tier.highlighted ? "text-signal-orange" : "text-ink-roast"
										}`}
									>
										{tier.name}
									</span>
									<span className="max-w-md flex-1 text-muted-foreground text-sm leading-relaxed">
										{tier.description}
									</span>
									<bdi
										className="font-mono text-ink-roast text-sm tabular-nums"
										dir="ltr"
									>
										{tier.price}
										<span className="text-muted-foreground">{tier.period}</span>
									</bdi>
								</li>
							))}
						</ul>
						<p className="scroll-reveal mt-6 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
							<bdi dir="ltr">
								Every tier has the same features — only the seat count changes
							</bdi>
						</p>
					</div>
				</section>

				{/* FAQ */}
				<section className="mx-auto max-w-[1200px] px-6 py-20" id="faq">
					<h2 className="scroll-reveal font-medium text-[44px] text-ink-roast leading-[1.05] tracking-[0.01em] sm:text-[72px] sm:leading-[1.0]">
						Questions, <span className="text-signal-orange">answered.</span>
					</h2>
					<div className="scroll-reveal mt-12 divide-y divide-sand-wash border-sand-wash border-y">
						{FAQ_ITEMS.map((item) => (
							<details className="group py-6" key={item.question}>
								<summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 [&::-webkit-details-marker]:hidden">
									<span className="font-medium text-[23px] text-ink-roast leading-[1.2] tracking-[0.01em]">
										{item.question}
									</span>
									<span
										aria-hidden="true"
										className="font-mono text-lg text-signal-orange transition-transform group-open:rotate-45"
									>
										+
									</span>
								</summary>
								<p className="mt-4 max-w-2xl text-[16px] text-ink-roast/80 leading-[1.5]">
									{item.answer}
								</p>
							</details>
						))}
					</div>
				</section>

				{/* Closing CTA band — Signal Orange editorial bookend */}
				<section className="bg-signal-orange px-6 py-24">
					<div className="scroll-reveal mx-auto max-w-[1200px]">
						<h2 className="max-w-4xl font-medium text-[44px] text-white leading-[0.98] tracking-[0.01em] sm:text-[72px]">
							Keep the record. Leave the chasing.
						</h2>
						<p className="mt-6 max-w-xl text-[20px] text-white/90 leading-[1.4]">
							Start free — your first workspace takes minutes, and every step your team
							takes is attributed and kept.
						</p>
						<Link
							className={cn(
								buttonVariants({ size: "lg" }),
								"mt-10 rounded-[12px] border-white bg-white px-6 py-3 font-medium text-[14px] text-signal-orange tracking-[0.03em] hover:border-white/90 hover:bg-white/90 hover:text-signal-orange",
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
