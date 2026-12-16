"use client";

import type { StatusBadgeState } from "@reimbursex/ui";
import {
	buttonVariants,
	StatusBadge,
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@reimbursex/ui";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatMoney } from "@/lib/currency";
import { cn } from "@/lib/utils";

/**
 * Landing hero (DESIGN-DIRECTION-v2 §9.1, Origin driver): Obsidian canvas,
 * whisper-weight Newsreader display with one italic stress word, white pill
 * primary, chrome-dark gradient panel behind the code-built reports table.
 * The rows are a typed sample mirroring the report list's columns — the
 * marketing surface is public and unauthenticated, so nothing is fetched.
 */
type SampleReport = {
	tag: number;
	title: string;
	costUnit: string;
	status: StatusBadgeState;
	statusLabel: string;
	amount: number;
};

const SAMPLE_REPORTS: SampleReport[] = [
	{
		tag: 128,
		title: "Client travel · BLR → SIN",
		costUnit: "TRIP",
		status: "PENDING_APPROVAL",
		statusLabel: "Pending approval",
		amount: 18_450,
	},
	{
		tag: 127,
		title: "Team dinner",
		costUnit: "FEST",
		status: "ACCEPTED",
		statusLabel: "Accepted",
		amount: 4_200,
	},
	{
		tag: 126,
		title: "Printer toner",
		costUnit: "OPS",
		status: "PAID",
		statusLabel: "Paid",
		amount: 2_890,
	},
	{
		tag: 125,
		title: "Design software renewal",
		costUnit: "PROD",
		status: "DRAFT",
		statusLabel: "Draft",
		amount: 9_999,
	},
];

const HEADLINE_WORDS = [
	{ text: "The", italic: false },
	{ text: "reimbursement", italic: true },
	{ text: "record", italic: false },
	{ text: "your", italic: false },
	{ text: "finance", italic: false },
	{ text: "team", italic: false },
	{ text: "trusts.", italic: false },
];

export function MarketingHero() {
	return (
		<section className="relative overflow-hidden bg-obsidian text-cloud">
			{/* Atmospheric layer (Unsplash, Engin Akyurt) at 20% under a fade to
			    the canvas — the Origin sky treatment, not a full-bleed photo. */}
			<Image
				alt=""
				aria-hidden="true"
				className="pointer-events-none object-cover opacity-20"
				fill
				priority
				sizes="100vw"
				src="/images/hero-atmosphere.jpg"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 bg-gradient-to-b from-obsidian/30 via-obsidian/60 to-obsidian"
			/>
			<div className="relative mx-auto max-w-page px-6 pt-16 pb-16 lg:pt-28 lg:pb-24">
				<div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
					{/* The argument. */}
					<div className="lg:col-span-5">
						<h1
							className="font-display-serif font-light text-[clamp(2.9rem,7.5vw,6rem)] text-cloud leading-[0.95] tracking-[-0.02em]"
							dir="ltr"
						>
							{HEADLINE_WORDS.map((word, index) => (
								<span
									className={`hero-word ${word.italic ? "italic" : ""}`}
									key={word.text}
									style={{ animationDelay: `${index * 80}ms` }}
								>
									{word.text}
									{index < HEADLINE_WORDS.length - 1 ? " " : ""}
								</span>
							))}
						</h1>
						<p className="mt-6 max-w-md text-ash-text text-lg leading-relaxed">
							Employees file receipts. Managers approve. Your ledger stays exact.
						</p>
						<div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
							<Link
								className={cn(
									buttonVariants({ size: "hero" }),
									"border-white bg-white text-obsidian shadow-[rgba(0,0,0,0.2)_0px_18px_20px_0px] hover:border-white/80 hover:bg-white/85 hover:text-obsidian",
								)}
								href="/auth"
							>
								Start free workspace
								<ArrowRightIcon className="size-4" />
							</Link>
							<Link
								className="font-medium text-cloud text-sm underline underline-offset-4 transition-colors hover:text-ash-text"
								href="/pricing"
							>
								See pricing
							</Link>
						</div>
						<p className="mt-10 font-mono text-[10px] text-ash-text uppercase leading-relaxed tracking-[0.16em]">
							<bdi dir="ltr">
								Encrypted bank details · Sealed at submission ·{" "}
								<Link
									className="underline underline-offset-4 hover:text-cloud"
									href="/legal/privacy-policy"
								>
									How your data is handled
								</Link>
							</bdi>
						</p>
					</div>

					{/* The artefact: the reports table on a chrome-dark panel. */}
					<div className="fade-in slide-in-from-bottom-2 animate-in duration-700 [animation-delay:600ms] [animation-fill-mode:both] lg:col-span-7">
						<div
							className="rounded-[30px] p-5 sm:p-8 lg:p-10"
							style={{
								background:
									"linear-gradient(135deg, rgb(43,43,44) 0%, rgb(19,19,19) 100%)",
							}}
						>
							<div className="overflow-hidden rounded-2xl border border-white/10 bg-obsidian text-cloud [&_td]:border-white/10 [&_td]:text-cloud [&_th]:border-white/10 [&_th]:text-ash-text [&_thead]:border-white/25 [&_thead]:bg-transparent [&_tr:hover]:bg-white/5">
								<Table aria-label="Example reimbursement reports">
									<TableCaption className="sr-only">
										Sample reports showing the statuses and amounts a finance team works
										through.
									</TableCaption>
									<TableHeader>
										<TableRow>
											<TableHead className="ps-4">Report</TableHead>
											<TableHead>Title</TableHead>
											<TableHead>Status</TableHead>
											<TableHead className="pe-4 text-end">Amount</TableHead>
										</TableRow>
									</TableHeader>
									<TableBody>
										{SAMPLE_REPORTS.map((report) => (
											<TableRow key={report.tag}>
												<TableCell className="ps-4 font-mono tabular-nums">
													<bdi dir="ltr">#{report.tag}</bdi>
												</TableCell>
												<TableCell className="max-w-[16rem] truncate">
													{report.title}
													<span className="ms-2 font-mono text-ash-text text-xs">
														{report.costUnit}
													</span>
												</TableCell>
												<TableCell>
													<StatusBadge
														label={report.statusLabel}
														size="sm"
														state={report.status}
														tone="on-dark"
													/>
												</TableCell>
												<TableCell className="pe-4 text-end">
													<bdi className="font-mono tabular-nums" dir="ltr">
														{formatMoney(report.amount, "INR", "en")}
													</bdi>
												</TableCell>
											</TableRow>
										))}
									</TableBody>
								</Table>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
