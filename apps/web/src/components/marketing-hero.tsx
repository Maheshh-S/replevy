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
import Link from "next/link";
import { formatMoney } from "@/lib/currency";
import { cn } from "@/lib/utils";

/**
 * Landing hero (DESIGN-DIRECTION-v2b §9.1): white Jeton canvas, whisper-weight
 * Newsreader display with one italic stress word, Signal Orange pill primary,
 * warm-wash card behind the code-built reports table. The rows are a typed
 * sample mirroring the report list's columns — the marketing surface is public
 * and unauthenticated, so nothing is fetched.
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
	{ text: "The", accent: false },
	{ text: "reimbursement", accent: true },
	{ text: "record", accent: false },
	{ text: "your", accent: false },
	{ text: "finance", accent: false },
	{ text: "team", accent: false },
	{ text: "trusts.", accent: false },
];

export function MarketingHero() {
	return (
		<section className="relative overflow-hidden bg-white text-foreground">
			<div className="relative mx-auto max-w-[1200px] px-6 pt-20 pb-20 lg:pt-28 lg:pb-24">
				<div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
					{/* Oversized editorial headline in weight 500 Sequel Sans */}
					<div className="lg:col-span-6">
						<h1
							className="font-medium text-[clamp(3rem,7.2vw,5.75rem)] text-ink-roast leading-[0.95] tracking-[0.01em]"
							dir="ltr"
						>
							{HEADLINE_WORDS.map((word, index) => (
								<span
									className={`hero-word ${word.accent ? "text-signal-orange" : ""}`}
									key={word.text}
									style={{ animationDelay: `${index * 70}ms` }}
								>
									{word.text}
									{index < HEADLINE_WORDS.length - 1 ? " " : ""}
								</span>
							))}
						</h1>
						<p className="mt-8 max-w-lg font-medium text-[23px] text-ink-roast leading-[1.25] tracking-[0.01em]">
							File claims from the web or Claude via 13-tool MCP. Convert 30+
							currencies live, enforce cost centre caps, and settle via UPI QR.
						</p>
						<div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
							<Link
								className={cn(
									buttonVariants({ size: "lg" }),
									"rounded-[12px] bg-signal-orange px-5 py-2.5 font-medium text-[14px] text-white tracking-[0.03em] hover:bg-brand-orange-tint hover:text-white",
								)}
								href="/auth"
							>
								Start free workspace
								<ArrowRightIcon className="size-4" />
							</Link>
							<Link
								className="inline-flex items-center gap-1.5 rounded-[8px] p-2 font-medium text-[14px] text-signal-orange tracking-[0.03em] transition-colors hover:bg-primary/[0.05]"
								href="/pricing"
							>
								See pricing
								<ArrowRightIcon className="size-3.5" />
							</Link>
						</div>
						<p className="mt-10 font-mono text-[11px] text-muted-foreground uppercase leading-relaxed tracking-[0.08em]">
							<bdi dir="ltr">
								AES-256-GCM banking · Zero-AI Streamable HTTP MCP ·{" "}
								<Link
									className="text-signal-orange underline underline-offset-4 hover:text-ink-roast"
									href="/docs"
								>
									Explore MCP &amp; API
								</Link>
							</bdi>
						</p>
					</div>

					{/* Jeton warm-tinted wrapper + inverted-shadow white card */}
					<div className="fade-in slide-in-from-bottom-2 animate-in duration-700 [animation-delay:400ms] [animation-fill-mode:both] lg:col-span-6">
						<div className="rounded-[16px] bg-primary/[0.05] p-5 sm:p-8">
							<div className="overflow-hidden rounded-[16px] bg-white p-4 text-foreground shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]">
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
													<span className="ms-2 font-mono text-muted-foreground text-xs">
														{report.costUnit}
													</span>
												</TableCell>
												<TableCell>
													<StatusBadge
														label={report.statusLabel}
														size="sm"
														state={report.status}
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
