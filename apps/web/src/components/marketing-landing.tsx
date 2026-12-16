"use client";

import { buttonVariants } from "@reimbursex/ui";
import {
	ArrowRightIcon,
	CheckIcon,
	LockIcon,
	ReceiptIcon,
	ShieldCheckIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MarketingHero } from "@/components/marketing-hero";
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
	tone = "default",
}: {
	/** Additive (DESIGN-DIRECTION-v2): dark glass chrome for the landing only. */
	tone?: "default" | "on-dark";
}) {
	const dark = tone === "on-dark";
	const linkClass = dark
		? "text-ash-text transition-colors hover:text-cloud"
		: "text-muted-foreground transition-colors hover:text-foreground";
	return (
		<header
			className={`sticky top-0 z-30 backdrop-blur-md ${
				dark
					? "border-white/10 border-b bg-obsidian/80 text-cloud"
					: "bg-background/90"
			}`}
		>
			<div className="mx-auto flex h-16 max-w-page items-center justify-between px-6">
				<Link
					className={`font-medium text-base tracking-tight ${
						dark ? "text-cloud" : "text-foreground"
					}`}
					href="/welcome"
				>
					Replevy
				</Link>
				<nav className="flex items-center gap-4 text-sm sm:gap-6">
					<Link
						className={`hidden sm:inline ${linkClass}`}
						href="/welcome#how-it-works"
					>
						How it works
					</Link>
					<Link className={linkClass} href="/docs">
						Docs
					</Link>
					<Link
						className={`hidden md:inline ${linkClass}`}
						href="/tools/gstin-validator"
					>
						Free Tools
					</Link>
					<Link className={linkClass} href="/pricing">
						Pricing
					</Link>
					<LocaleSwitcher
						className="hidden sm:inline-flex"
						tone={dark ? "on-dark" : "default"}
					/>
					<Link
						className={
							dark
								? cn(
										buttonVariants({ size: "sm" }),
										"border-white bg-white text-obsidian hover:border-white/80 hover:bg-white/85 hover:text-obsidian",
									)
								: buttonVariants({ size: "sm", variant: "outline" })
						}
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
		<section className="mx-auto max-w-page px-6 py-20" id="pricing">
			<div className="mx-auto max-w-2xl text-center">
				<h2 className="font-normal text-heading sm:text-heading-lg">
					Pay for seats. Nothing else.
				</h2>
				<p className="mt-3 text-body-sm text-muted-foreground sm:text-body">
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
								<span className="font-mono text-heading tabular-nums">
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

const HOW_IT_WORKS = [
	{
		step: "01",
		title: "File a report with receipts",
		body:
			"Employees add expenses, attach bills, and pick a cost centre. Reports stay editable until they are submitted.",
		tileClass: "bg-iris-gleam",
		featured: true,
	},
	{
		step: "02",
		title: "Managers review",
		body:
			"Approvers see the claim, the receipts and the whole history of who touched it — then accept, reject, or ask for changes.",
		tileClass: "bg-orchid-bloom",
		featured: false,
	},
	{
		step: "03",
		title: "Your books stay exact",
		body:
			"Finance marks the claim paid and records the reference. Replevy keeps the record; your team moves the money.",
		tileClass: "bg-periwinkle",
		featured: false,
	},
];

const AUDIT_ROWS = [
	{ actor: "ANANYA R", action: "SUBMITTED", ref: "#128", when: "09:41" },
	{ actor: "ROHAN K", action: "ACCEPTED", ref: "#127", when: "11:02" },
	{ actor: "MEERA S", action: "MARKED PAID", ref: "#126", when: "16:20" },
];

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
		<div className="min-h-screen bg-obsidian text-cloud" lang="en">
			<script
				// biome-ignore lint/security/noDangerouslySetInnerHtml: static JSON-LD schema
				dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
				type="application/ld+json"
			/>
			<MarketingNavbar tone="on-dark" />

			<main id="main">
				<MarketingHero />

				{/* How It Works — Origin chromatic category tiles (one chroma per
				    step; near-black text on chroma for AA at body sizes). */}
				<section className="px-6 py-24" id="how-it-works">
					<div className="mx-auto max-w-page">
						<p className="scroll-reveal font-mono text-[11px] text-ash-text uppercase tracking-[0.08em]">
							<bdi dir="ltr">How it works</bdi>
						</p>
						<h2 className="scroll-reveal mt-4 font-display-serif font-light text-5xl text-cloud leading-[1.0] sm:text-6xl">
							Three steps. <span className="italic">One record.</span>
						</h2>
						<div className="mt-12 grid gap-4 md:grid-cols-3">
							{HOW_IT_WORKS.map((step) => (
								<div
									className={`scroll-reveal rounded-[30px] p-8 text-obsidian ${step.tileClass} ${step.featured ? "border-turn" : ""}`}
									key={step.step}
								>
									<p className="font-medium font-mono text-[11px] uppercase tracking-[0.08em]">
										<bdi dir="ltr">{step.step}</bdi>
									</p>
									<h3 className="mt-16 font-display-serif text-4xl leading-[1.05]">
										{step.title}
									</h3>
									<p className="mt-4 text-base leading-relaxed">{step.body}</p>
								</div>
							))}
						</div>
					</div>
				</section>

				{/* Feature A — left text, right visual: sealed banking snapshot. */}
				<section className="mx-auto max-w-page px-6 py-16">
					<div className="grid items-center gap-10 lg:grid-cols-2">
						<div className="scroll-reveal">
							<p className="font-mono text-[11px] text-ash-text uppercase tracking-[0.08em]">
								<bdi dir="ltr">Banking</bdi>
							</p>
							<h3 className="mt-4 font-display-serif font-light text-4xl text-cloud leading-[1.05] sm:text-5xl">
								Sealed at <span className="italic">submission.</span>
							</h3>
							<p className="mt-5 max-w-md text-ash-text leading-relaxed">
								Bank details are encrypted at rest, then frozen into the report the
								moment it is submitted — so an approved figure can never change
								afterward. Receipts preview beside the expense they belong to, visible
								only to people in your workspace.
							</p>
							<p className="mt-6 flex items-center gap-2 text-cloud text-sm">
								<LockIcon aria-hidden="true" className="size-4 text-silver" />
								<Link
									className="underline underline-offset-4 hover:text-ash-text"
									href="/legal/privacy-policy"
								>
									How your data is handled
								</Link>
							</p>
						</div>
						<div
							className="scroll-reveal rounded-[30px] p-8"
							style={{
								background:
									"linear-gradient(135deg, rgb(43,43,44) 0%, rgb(19,19,19) 100%)",
							}}
						>
							<p className="font-mono text-[10px] text-ash-text uppercase tracking-[0.16em]">
								<bdi dir="ltr">Report #128 — Banking snapshot</bdi>
							</p>
							<dl className="mt-6 space-y-4 font-mono text-cloud text-sm">
								<div className="flex items-baseline justify-between gap-4 border-white/10 border-b pb-3">
									<dt className="text-[11px] text-ash-text uppercase tracking-[0.08em]">
										Account holder
									</dt>
									<dd>
										<bdi dir="ltr">A. Rao</bdi>
									</dd>
								</div>
								<div className="flex items-baseline justify-between gap-4 border-white/10 border-b pb-3">
									<dt className="text-[11px] text-ash-text uppercase tracking-[0.08em]">
										Status
									</dt>
									<dd>
										<bdi dir="ltr">Sealed</bdi>
									</dd>
								</div>
								<div className="flex items-baseline justify-between gap-4">
									<dt className="text-[11px] text-ash-text uppercase tracking-[0.08em]">
										Sealed at
									</dt>
									<dd>
										<bdi dir="ltr">Submission · 09:41 IST</bdi>
									</dd>
								</div>
							</dl>
						</div>
					</div>
				</section>

				{/* Feature B — right text, left visual: the audit trail. */}
				<section className="mx-auto max-w-page px-6 py-16">
					<div className="grid items-center gap-10 lg:grid-cols-2">
						<div className="scroll-reveal order-2 rounded-[30px] border border-white/10 bg-abyss p-8 lg:order-1">
							<p className="font-mono text-[10px] text-ash-text uppercase tracking-[0.16em]">
								<bdi dir="ltr">Audit trail — Report #128</bdi>
							</p>
							<ul className="mt-6 divide-y divide-white/10 font-mono text-cloud text-sm">
								{AUDIT_ROWS.map((row) => (
									<li
										className="flex flex-wrap items-baseline gap-x-4 gap-y-1 py-3"
										key={`${row.ref}-${row.action}`}
									>
										<bdi dir="ltr">
											<span className="text-silver">{row.actor}</span>
											<span className="text-ash-text"> · </span>
											<span>{row.action}</span>
											<span className="text-ash-text"> · </span>
											<span>{row.ref}</span>
											<span className="text-ash-text"> · </span>
											<span className="tabular-nums">{row.when}</span>
										</bdi>
									</li>
								))}
							</ul>
							<p className="mt-4 flex items-center gap-2 text-ash-text text-sm">
								<ShieldCheckIcon aria-hidden="true" className="size-4 text-silver" />
								Every action on the record, attributed.
							</p>
						</div>
						<div className="scroll-reveal order-1 lg:order-2">
							<p className="font-mono text-[11px] text-ash-text uppercase tracking-[0.08em]">
								<bdi dir="ltr">Accountability</bdi>
							</p>
							<h3 className="mt-4 font-display-serif font-light text-4xl text-cloud leading-[1.05] sm:text-5xl">
								Who touched it, <span className="italic">and when.</span>
							</h3>
							<p className="mt-5 max-w-md text-ash-text leading-relaxed">
								Submitted, approved, revised, paid — each step is named with who did it
								and when. Approvers see the claim, the receipts and the whole history
								before they decide; finance keeps one exact record.
							</p>
							<p className="mt-6 flex items-center gap-2 text-cloud text-sm">
								<ReceiptIcon aria-hidden="true" className="size-4 text-silver" />
								Receipts that open in place, beside their expense.
							</p>
						</div>
					</div>
				</section>

				{/* Pricing preview — teaser only; the full tier detail lives on
				    /pricing (PricingSection, untouched). Orange is the pricing
				    family's accent per DESIGN-DIRECTION-v2. */}
				<section
					className="border-white/10 border-y bg-abyss px-6 py-24"
					id="pricing-preview"
				>
					<div className="mx-auto max-w-page">
						<div className="scroll-reveal flex flex-wrap items-end justify-between gap-6">
							<div>
								<p className="font-mono text-[11px] text-ash-text uppercase tracking-[0.08em]">
									<bdi dir="ltr">Pricing</bdi>
								</p>
								<h2 className="mt-4 font-display-serif font-light text-5xl text-cloud leading-[1.0] sm:text-6xl">
									Pay for seats. <span className="italic">Nothing else.</span>
								</h2>
							</div>
							<Link
								className="inline-flex items-center gap-2 font-medium text-signal-orange text-sm underline underline-offset-4 hover:text-cloud"
								href="/pricing"
							>
								See pricing
								<ArrowRightIcon aria-hidden="true" className="size-4" />
							</Link>
						</div>
						<ul className="mt-12 divide-y divide-white/10 border-white/10 border-y">
							{PRICING_TIERS.map((tier) => (
								<li
									className="scroll-reveal flex flex-wrap items-baseline gap-x-8 gap-y-2 py-5"
									key={tier.name}
								>
									<span
										className={`font-display-serif text-3xl ${
											tier.highlighted ? "text-signal-orange" : "text-cloud"
										}`}
									>
										{tier.name}
									</span>
									<span className="max-w-md flex-1 text-ash-text text-sm leading-relaxed">
										{tier.description}
									</span>
									<bdi className="font-mono text-cloud text-sm tabular-nums" dir="ltr">
										{tier.price}
										<span className="text-ash-text">{tier.period}</span>
									</bdi>
								</li>
							))}
						</ul>
						<p className="scroll-reveal mt-6 font-mono text-[10px] text-ash-text uppercase tracking-[0.16em]">
							<bdi dir="ltr">
								Every tier has the same features — only the seat count changes
							</bdi>
						</p>
					</div>
				</section>

				{/* FAQ — hairline accordion, serif questions. */}
				<section className="mx-auto max-w-4xl px-6 py-24" id="faq">
					<h2 className="scroll-reveal text-center font-display-serif font-light text-5xl text-cloud leading-[1.0] sm:text-6xl">
						Questions, <span className="italic">answered.</span>
					</h2>
					<div className="scroll-reveal mt-12 divide-y divide-white/10 border-white/10 border-y">
						{FAQ_ITEMS.map((item) => (
							<details className="group py-6" key={item.question}>
								<summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 [&::-webkit-details-marker]:hidden">
									<span className="font-display-serif text-2xl text-cloud leading-snug">
										{item.question}
									</span>
									<span
										aria-hidden="true"
										className="font-mono text-ash-text text-lg transition-transform group-open:rotate-45"
									>
										+
									</span>
								</summary>
								<p className="mt-4 max-w-2xl text-ash-text leading-relaxed">
									{item.answer}
								</p>
							</details>
						))}
					</div>
				</section>

				{/* Closing CTA band — Obsidian bookend, one Orange moment
				    (second Unsplash atmosphere, Vita Leonis, at low opacity). */}
				<section className="relative overflow-hidden border-white/10 border-t px-6 py-28">
					<Image
						alt=""
						aria-hidden="true"
						className="pointer-events-none object-cover opacity-15"
						fill
						sizes="100vw"
						src="/images/hero-atmosphere-2.jpg"
					/>
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/70 to-obsidian"
					/>
					<div className="scroll-reveal relative mx-auto max-w-3xl text-center">
						<h2 className="font-display-serif font-light text-5xl text-cloud leading-[1.0] sm:text-7xl">
							Keep the record. <span className="italic">Leave the chasing.</span>
						</h2>
						<p className="mx-auto mt-6 max-w-xl text-ash-text leading-relaxed">
							Start free — your first workspace takes minutes, and every step your team
							takes is attributed and kept.
						</p>
						<Link
							className={cn(
								buttonVariants({ size: "hero" }),
								"mt-10 border-signal-orange bg-signal-orange text-white hover:border-signal-orange/85 hover:bg-signal-orange/90 hover:text-white",
							)}
							href="/auth"
						>
							Start free workspace
							<ArrowRightIcon className="size-4" />
						</Link>
					</div>
				</section>
			</main>

			<footer className="border-white/10 border-t bg-abyss py-12 text-xs">
				<div className="mx-auto max-w-page px-6">
					<div className="flex flex-wrap items-baseline justify-between gap-6">
						<div>
							<p className="font-medium text-base text-cloud tracking-tight">
								Replevy
							</p>
							<p className="mt-2 font-mono text-[10px] text-ash-text uppercase tracking-[0.16em]">
								<bdi dir="ltr">The reimbursement record — kept exact</bdi>
							</p>
						</div>
						<nav
							aria-label="Footer"
							className="flex flex-wrap gap-x-5 gap-y-2 text-ash-text"
						>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/about"
							>
								About
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/docs"
							>
								API &amp; MCP Docs
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/pricing"
							>
								Pricing
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/tools/gstin-validator"
							>
								GSTIN Validator
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/tools/fx-expense-calculator"
							>
								FX Calculator
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/compare/replevy-vs-expensify"
							>
								vs Expensify
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/solutions/startups"
							>
								For Startups
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/contact"
							>
								Contact
							</Link>
							<a
								className="underline underline-offset-4 hover:text-cloud"
								href="/llms.txt"
							>
								llms.txt
							</a>
							<a
								className="underline underline-offset-4 hover:text-cloud"
								href="https://github.com/Maheshh-S/reimbursex"
								rel="noopener noreferrer"
								target="_blank"
							>
								GitHub
							</a>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/legal/privacy-policy"
							>
								Privacy
							</Link>
							<Link
								className="underline underline-offset-4 hover:text-cloud"
								href="/legal/terms-of-use"
							>
								Terms
							</Link>
						</nav>
					</div>
					<p className="mt-8 border-white/10 border-t pt-6 font-mono text-[10px] text-ash-text uppercase tracking-[0.16em]">
						<bdi dir="ltr">
							Replevy records expenses and approvals — your organisation pays
						</bdi>
					</p>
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
							<span className="font-medium font-mono text-heading-lg tabular-nums">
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
