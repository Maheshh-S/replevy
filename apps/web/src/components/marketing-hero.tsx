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

/**
 * The hero's product visual (DESIGN.md §5, Prompt 7 direction): the real
 * reports table, code-built, rising from the fold — not a screenshot and not
 * an illustration. The asymmetric split puts the argument on the left and the
 * artefact on the right.
 *
 * The rows are a typed sample, not a fetch: the marketing surface is public
 * and unauthenticated. Their shape mirrors the report list's own columns so the
 * picture cannot drift from the product.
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

export function MarketingHero() {
	return (
		<section className="mx-auto max-w-[1200px] px-6 pt-16 pb-14 lg:pt-24 lg:pb-20">
			<div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
				{/* The argument. */}
				<div className="fade-in slide-in-from-bottom-1 animate-in duration-200 lg:col-span-5">
					<h1 className="font-normal text-4xl text-foreground leading-[1.05] tracking-[-0.05em] sm:text-5xl lg:text-6xl">
						The reimbursement record your finance team trusts.
					</h1>
					<p className="mt-5 max-w-md text-base text-muted-foreground leading-relaxed sm:text-lg">
						Employees file receipts. Managers approve. Your ledger stays exact.
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
						<Link className={buttonVariants({ size: "lg" })} href="/auth">
							Start free workspace
							<ArrowRightIcon className="size-4" />
						</Link>
						<Link
							className="font-medium text-foreground text-sm underline underline-offset-4 transition-colors hover:text-muted-foreground"
							href="/pricing"
						>
							See pricing
						</Link>
					</div>
					<p className="mt-8 max-w-md text-muted-foreground text-xs leading-relaxed">
						Bank details are encrypted, then sealed at the moment a report is
						submitted.{" "}
						<Link
							className="text-foreground underline underline-offset-4"
							href="/legal/privacy-policy"
						>
							How your data is handled
						</Link>
					</p>
				</div>

				{/* The artefact: the reports table itself, cut by the fold. */}
				<div className="fade-in slide-in-from-bottom-1 animate-in delay-75 duration-200 lg:col-span-7">
					<div className="overflow-hidden rounded-xl border bg-card">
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
											#{report.tag}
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
		</section>
	);
}
