"use client";

import { buttonVariants } from "@reimbursex/ui";
import {
	CheckIcon,
	LockIcon,
	ReceiptIcon,
	ShieldCheckIcon,
} from "lucide-react";
import Link from "next/link";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MarketingHero } from "@/components/marketing-hero";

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

export function MarketingNavbar() {
	return (
		<header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur-md">
			<div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
				<Link
					className="flex items-center gap-2 font-semibold text-base tracking-tight"
					href="/welcome"
				>
					<span className="flex size-7 items-center justify-center rounded-md bg-foreground font-bold text-background text-xs">
						R
					</span>
					<span>Replevy</span>
				</Link>
				<nav className="flex items-center gap-4 text-sm sm:gap-6">
					<Link
						className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
						href="/welcome#how-it-works"
					>
						How it works
					</Link>
					<Link
						className="text-muted-foreground transition-colors hover:text-foreground"
						href="/docs"
					>
						Docs
					</Link>
					<Link
						className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline"
						href="/tools/gstin-validator"
					>
						Free Tools
					</Link>
					<Link
						className="text-muted-foreground transition-colors hover:text-foreground"
						href="/pricing"
					>
						Pricing
					</Link>
					<LocaleSwitcher className="hidden sm:inline-flex" />
					<Link
						className={buttonVariants({ size: "sm", variant: "outline" })}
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
		<section className="mx-auto max-w-6xl px-6 py-20" id="pricing">
			<div className="mx-auto max-w-2xl text-center">
				<h2 className="font-normal text-3xl tracking-[-0.01em] sm:text-4xl">
					Pay for seats. Nothing else.
				</h2>
				<p className="mt-3 text-muted-foreground text-sm sm:text-base">
					Every tier has the same features. The only difference is how many people
					can work in the workspace.
				</p>
			</div>

			{/* Pattern 5: mobile (<640px) stacked ruled cards; the ruled grid owns ≥640px. */}
			<PricingStack tiers={PRICING_TIERS} />

			<div className="mt-12 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
				{PRICING_TIERS.map((tier) => (
					<div
						className="flex flex-col justify-between rounded-xl border bg-card p-6"
						key={tier.name}
					>
						<div>
							<div className="border-b pb-3">
								{tier.highlighted ? (
									<h3 className="-mx-6 -mt-6 mb-3 rounded-t-xl bg-primary px-6 py-2 font-medium text-[13px] text-primary-foreground">
										{tier.name}
									</h3>
								) : (
									<h3 className="font-medium text-base">{tier.name}</h3>
								)}
							</div>
							<div className="mt-4 flex items-baseline gap-1">
								<span className="font-mono text-3xl tabular-nums tracking-tight">
									{tier.price}
								</span>
								<span className="text-muted-foreground text-xs">{tier.period}</span>
							</div>
							<p className="mt-1 font-medium text-muted-foreground text-xs">
								{tier.seats}
							</p>
							<p className="mt-3 text-muted-foreground text-xs leading-relaxed">
								{tier.description}
							</p>
							<ul className="mt-5 flex flex-col gap-2.5 text-xs">
								{tier.features.map((feat) => (
									<li className="flex items-start gap-2" key={feat}>
										<CheckIcon
											aria-hidden="true"
											className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
										/>
										<span>{feat}</span>
									</li>
								))}
							</ul>
						</div>
						<Link
							className={buttonVariants({
								className: "mt-6 w-full",
								variant: tier.highlighted ? "default" : "outline",
								size: "sm",
							})}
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
			"Replevy is an expense and reimbursement record for teams. Employees file claims with receipts, managers approve them, and finance marks them paid — with every step attributed and kept.",
	},
	{
		question: "Who moves the money?",
		answer:
			"Your team does. Replevy records the reimbursement and the reference your treasurer used; it does not hold funds or send payments.",
	},
	{
		question: "How does multi-currency work?",
		answer:
			"Employees can file a claim in a foreign currency. Replevy converts it at a rate captured at submission time and keeps that figure fixed for the record.",
	},
	{
		question: "Which languages are supported?",
		answer:
			"Seven: English, Hindi, German, Spanish, French, Japanese and Arabic, including a right-to-left layout for Arabic.",
	},
	{
		question: "How are bank details and receipts protected?",
		answer:
			"Bank details are encrypted at rest and sealed into the report when it is submitted, so approved figures cannot change. Receipts are visible only to people in your workspace, and a shared report is a read-only link that can be revoked.",
	},
];

const STRUCTURED_DATA = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			name: "Replevy",
			url: "https://replevy.in",
		},
		{
			"@type": "SoftwareApplication",
			name: "Replevy",
			applicationCategory: "BusinessApplication",
			operatingSystem: "Web",
			url: "https://replevy.in",
			description:
				"An expense and reimbursement record for finance teams: employees file receipts, managers approve, finance marks paid. Multi-currency, seven languages, every step attributed.",
			keywords:
				"expense management, reimbursement record, multi-currency expense reports, cost centre budgets, GSTIN verification",
			featureList: [
				"Report and expense history with receipts",
				"Multi-currency conversion fixed at submission",
				"Seven languages including Arabic RTL",
				"Cost centre budgets and duplicate / GSTIN checks",
				"Encrypted bank details sealed at submission",
				"Read-only shareable audit links",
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
			url: "https://replevy.in",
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

export function MarketingLanding() {
	return (
		// The marketing copy is written in English and is not routed through the
		// message catalogue yet: naming that keeps the page's language honest
		// under a locale like Arabic (WCAG 3.1.1), whichever way the page is read.
		<div className="min-h-screen bg-background text-foreground" lang="en">
			<script
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD schema
				dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
				type="application/ld+json"
			/>
			<MarketingNavbar />

			<main id="main">
				<MarketingHero />

				{/* How It Works */}
				<section className="border-y bg-muted/20 px-6 py-16" id="how-it-works">
					<h2 className="mx-auto max-w-6xl font-normal text-2xl tracking-[-0.01em] sm:text-3xl">
						How it works
					</h2>
					<div className="mx-auto mt-8 grid max-w-6xl gap-6 md:grid-cols-3">
						<div className="rounded-xl border bg-card p-6">
							<ReceiptIcon className="size-5 text-foreground" />
							<h3 className="mt-4 font-medium text-base">
								1. File a report with receipts
							</h3>
							<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
								Employees add expenses, attach bills, and pick a cost centre. Reports
								stay editable until they are submitted.
							</p>
						</div>
						<div className="rounded-xl border bg-card p-6">
							<ShieldCheckIcon className="size-5 text-foreground" />
							<h3 className="mt-4 font-medium text-base">2. Managers review</h3>
							<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
								Approvers see the claim, the receipts and the whole history of who
								touched it — then accept, reject, or ask for changes.
							</p>
						</div>
						<div className="rounded-xl border bg-card p-6">
							<LockIcon className="size-5 text-foreground" />
							<h3 className="mt-4 font-medium text-base">3. Your books stay exact</h3>
							<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
								Finance marks the claim paid and records the reference. Replevy keeps
								the record; your team moves the money.
							</p>
						</div>
					</div>
				</section>

				{/* What the record gives you */}
				<section className="mx-auto max-w-6xl px-6 pt-16">
					<div className="grid gap-4 rounded-xl border bg-muted/20 p-6 sm:grid-cols-3">
						<div className="flex items-start gap-3">
							<LockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
							<div>
								<p className="font-medium text-sm">Bank details sealed on submit</p>
								<p className="text-muted-foreground text-xs">
									Encrypted at rest, then frozen into the report so a figure can never
									change after approval.
								</p>
							</div>
						</div>
						<div className="flex items-start gap-3">
							<ReceiptIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
							<div>
								<p className="font-medium text-sm">Receipts that open in place</p>
								<p className="text-muted-foreground text-xs">
									Bills preview beside the expense they belong to, visible only to people
									in your workspace.
								</p>
							</div>
						</div>
						<div className="flex items-start gap-3">
							<ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
							<div>
								<p className="font-medium text-sm">Every action on the record</p>
								<p className="text-muted-foreground text-xs">
									Submitted, approved, revised, paid — each step named with who did it
									and when.
								</p>
							</div>
						</div>
					</div>
				</section>

				<PricingSection />

				{/* FAQ for Users & AI Answer Engines */}
				<section className="mx-auto max-w-4xl px-6 py-16" id="faq">
					<h2 className="text-center font-normal text-2xl tracking-[-0.01em] sm:text-3xl">
						Frequently Asked Questions
					</h2>
					<div className="mt-8 grid gap-4 sm:grid-cols-2">
						{FAQ_ITEMS.map((item) => (
							<div className="rounded-xl border bg-card p-5" key={item.question}>
								<h3 className="font-medium text-sm">{item.question}</h3>
								<p className="mt-2 text-muted-foreground text-xs leading-relaxed">
									{item.answer}
								</p>
							</div>
						))}
					</div>
				</section>
			</main>

			<footer className="border-t py-8 text-center text-muted-foreground text-xs">
				<div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-2 px-6">
					<span>Replevy • Built for Global Teams, Startups &amp; Campuses</span>
					<Link className="underline hover:text-foreground" href="/about">
						About
					</Link>
					<Link className="underline hover:text-foreground" href="/docs">
						API &amp; MCP Docs
					</Link>
					<Link className="underline hover:text-foreground" href="/pricing">
						Pricing
					</Link>
					<Link
						className="underline hover:text-foreground"
						href="/tools/gstin-validator"
					>
						GSTIN Validator
					</Link>
					<Link
						className="underline hover:text-foreground"
						href="/tools/fx-expense-calculator"
					>
						FX Calculator
					</Link>
					<Link
						className="underline hover:text-foreground"
						href="/compare/replevy-vs-expensify"
					>
						vs Expensify
					</Link>
					<Link
						className="underline hover:text-foreground"
						href="/solutions/startups"
					>
						For Startups
					</Link>
					<Link className="underline hover:text-foreground" href="/contact">
						Contact
					</Link>
					<a className="underline hover:text-foreground" href="/llms.txt">
						llms.txt
					</a>
					<a
						className="underline hover:text-foreground"
						href="https://github.com/Maheshh-S/reimbursex"
						rel="noopener noreferrer"
						target="_blank"
					>
						GitHub
					</a>
					<Link
						className="underline hover:text-foreground"
						href="/legal/privacy-policy"
					>
						Privacy
					</Link>
					<Link
						className="underline hover:text-foreground"
						href="/legal/terms-of-use"
					>
						Terms
					</Link>
				</div>
			</footer>
		</div>
	);
}

type PricingTier = (typeof PRICING_TIERS)[number];

/**
 * Pattern 5 — mobile (<640px) pricing variant: vertically stacked ruled
 * cards (2px Ink top rule, like the desktop table), features collapsed into
 * a details accordion, one full-width Ink pill per tier. The highlighted
 * tier keeps an Ink band header; no "Popular" badge, no colored highlight.
 */
function PricingStack({ tiers }: { tiers: PricingTier[] }) {
	return (
		<div className="mt-12 flex flex-col gap-4 sm:hidden">
			{tiers.map((tier) => (
				<div className="rounded-xl border bg-card" key={tier.name}>
					{tier.highlighted ? (
						<p className="rounded-t-xl bg-primary px-6 py-2 font-medium text-[13px] text-primary-foreground">
							{tier.name}
						</p>
					) : null}
					<div className="p-6">
						<h3 className="font-medium text-lg">
							{tier.highlighted ? null : tier.name}
						</h3>
						<p className="mt-2 flex items-baseline gap-1">
							<span className="font-medium font-mono text-4xl tracking-tight">
								{tier.price}
							</span>
							<span className="text-muted-foreground text-xs">{tier.period}</span>
						</p>
						<p className="mt-1 font-medium text-muted-foreground text-xs">
							{tier.seats}
						</p>
						<p className="mt-3 text-muted-foreground text-xs leading-relaxed">
							{tier.description}
						</p>
						<details className="group mt-4">
							<summary className="cursor-pointer font-medium text-[13px] text-foreground underline underline-offset-4">
								All features
							</summary>
							<ul className="mt-3 flex flex-col gap-2.5 text-[13px]">
								{tier.features.map((feature) => (
									<li className="flex items-start gap-2" key={feature}>
										<CheckIcon
											aria-hidden="true"
											className="mt-0.5 size-3.5 shrink-0 text-muted-foreground"
										/>
										<span>{feature}</span>
									</li>
								))}
							</ul>
						</details>
						<Link
							className={buttonVariants({
								className: "mt-6 h-12 w-full",
								variant: tier.highlighted ? "default" : "outline",
							})}
							href={tier.href}
						>
							{tier.cta}
						</Link>
					</div>
				</div>
			))}
		</div>
	);
}
