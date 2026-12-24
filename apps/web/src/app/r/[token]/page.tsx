import { StatusBadge } from "@reimbursex/ui";
import { format } from "date-fns";
import { FileXIcon } from "lucide-react";
import Link from "next/link";
import { formatMoney } from "@/lib/currency";
import { expenseTypeLabel } from "@/lib/i18n-labels";
import { ROUTES } from "@/lib/routes";
import { db } from "@/server/db";
import { verifyReportShareToken } from "@/server/modules/report/share-token";

interface Props {
	params: Promise<{ token: string }>;
}

/**
 * Public share (DESIGN-DIRECTION-v2b §9.12): chrome-less read-only document
 * on Linen. The token is verified server-side (HMAC-signed); an invalid or
 * expired link renders a dedicated panel instead of the branded 404. No app
 * chrome, no editable fields, no marketing.
 */
export default async function SharedAuditReceiptPage({ params }: Props) {
	const { token } = await params;
	const verified = verifyReportShareToken(token);
	if (!verified) {
		return <ShareInvalidPanel />;
	}

	const report = await db.report.findFirst({
		where: {
			id: verified.reportId,
			organizationId: verified.organizationId,
		},
		include: {
			organization: { select: { name: true, baseCurrency: true } },
			costUnit: { select: { tag: true, title: true } },
			owner: { select: { name: true } },
			expenses: {
				orderBy: { startDate: "asc" },
			},
		},
	});

	if (!report) {
		return <ShareInvalidPanel />;
	}

	const baseCurrency = report.organization.baseCurrency ?? "INR";
	const total = report.expenses.reduce((s, e) => s + Number(e.amount), 0);
	const headClass =
		"font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground";

	return (
		<main className="min-h-screen bg-background px-4 py-12" id="main">
			<article className="mx-auto w-full max-w-[720px] space-y-8 rounded-2xl border border-border bg-card p-8 shadow-[rgba(0,0,0,0.05)_0_0_0_1px_inset]">
				<div className="flex flex-wrap items-start justify-between gap-4">
					<div>
						<p className="font-medium text-base text-foreground">ReimburseX</p>
						<p className="mt-2 font-mono text-[10px] text-muted-foreground uppercase leading-relaxed tracking-[0.16em]">
							<bdi dir="ltr">Shared report</bdi>
						</p>
					</div>
				</div>

				<header className="flex flex-wrap items-start justify-between gap-4 border-border border-b pb-6">
					<div>
						<div className="flex flex-wrap items-center gap-3">
							<h1 className="font-medium text-2xl text-foreground">{report.title}</h1>
							<StatusBadge label={report.status} size="sm" state={report.status} />
						</div>
						<p className="mt-2 font-mono text-muted-foreground text-xs">
							<bdi dir="ltr">
								#{report.tag} · {format(report.createdAt, "dd.MM.yyyy")} · by{" "}
								{report.owner.name}
							</bdi>
						</p>
						<p className="mt-1 text-muted-foreground text-sm">
							{report.organization.name} · {report.costUnit.tag} ·{" "}
							{report.costUnit.title}
						</p>
					</div>
					<div className="text-end">
						<p className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
							<bdi dir="ltr">Total</bdi>
						</p>
						<p className="mt-1 font-mono text-4xl text-foreground tabular-nums">
							<bdi dir="ltr">{formatMoney(total, baseCurrency)}</bdi>
						</p>
					</div>
				</header>

				<section className="space-y-3">
					<h2 className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
						<bdi dir="ltr">Line items</bdi>
					</h2>
					<div className="overflow-x-auto">
						<table
							aria-label="Shared report line items"
							className="w-full min-w-[520px]"
						>
							<caption className="sr-only">
								Itemized expenses for {report.title}
							</caption>
							<thead className="border-t-2 border-t-primary bg-surface-2">
								<tr>
									<th className={`${headClass} px-3 py-2 text-start`} scope="col">
										Description
									</th>
									<th className={`${headClass} px-3 py-2 text-start`} scope="col">
										Type
									</th>
									<th className={`${headClass} px-3 py-2 text-start`} scope="col">
										Date
									</th>
									<th className={`${headClass} px-3 py-2 text-end`} scope="col">
										Amount
									</th>
								</tr>
							</thead>
							<tbody>
								{report.expenses.map((exp) => {
									const origCurrency = exp.originalCurrency ?? baseCurrency;
									const origAmount =
										exp.originalAmount != null
											? Number(exp.originalAmount)
											: Number(exp.amount);
									const showFx = origCurrency !== baseCurrency;
									return (
										<tr className="border-border border-b" key={exp.id}>
											<td className="px-3 py-2.5 text-foreground text-sm">
												{exp.description || "—"}
											</td>
											<td className="px-3 py-2.5">
												<span className="inline-flex items-center rounded-full border border-border bg-surface-2 px-2 py-0.5 font-mono text-[11px]">
													{expenseTypeLabel(exp.type)}
												</span>
											</td>
											<td className="px-3 py-2.5 font-mono text-muted-foreground text-xs tabular-nums">
												<bdi dir="ltr">{format(exp.startDate, "dd.MM.yyyy")}</bdi>
											</td>
											<td className="px-3 py-2.5 text-end font-mono text-sm tabular-nums">
												<bdi dir="ltr">{formatMoney(Number(exp.amount), baseCurrency)}</bdi>
												{showFx ? (
													<span className="mt-0.5 block font-mono text-[11px] text-muted-foreground tabular-nums">
														<bdi dir="ltr">
															{formatMoney(origAmount, origCurrency)} @{" "}
															{Number(exp.fxRate).toFixed(4)}
														</bdi>
													</span>
												) : null}
											</td>
										</tr>
									);
								})}
								<tr className="border-t bg-muted">
									<td
										className="px-3 py-2.5 text-end font-mono text-muted-foreground text-sm"
										colSpan={3}
									>
										Total
									</td>
									<td className="px-3 py-2.5 text-end font-medium font-mono text-sm tabular-nums">
										<bdi dir="ltr">{formatMoney(total, baseCurrency)}</bdi>
									</td>
								</tr>
							</tbody>
						</table>
					</div>
				</section>

				{report.payoutReference ? (
					<p className="font-mono text-[11px] text-muted-foreground">
						<bdi dir="ltr">Payment reference · {report.payoutReference}</bdi>
					</p>
				) : null}

				<footer className="border-border border-t pt-5">
					<p className="font-mono text-[10px] text-muted-foreground uppercase leading-relaxed tracking-[0.16em]">
						<bdi dir="ltr">Signed read-only link · no edits possible</bdi>
					</p>
				</footer>
			</article>
		</main>
	);
}

function ShareInvalidPanel() {
	return (
		<main
			className="flex min-h-screen items-center justify-center bg-background px-4 py-12"
			id="main"
		>
			<div
				className="w-full max-w-[480px] rounded-2xl border border-border bg-card p-8 text-center shadow-[rgba(0,0,0,0.05)_0_0_0_1px_inset]"
				role="alert"
			>
				<div className="mx-auto flex size-12 items-center justify-center rounded-full bg-surface-2">
					<FileXIcon className="size-5 text-muted-foreground" />
				</div>
				<h1 className="mt-5 font-medium text-foreground text-xl">
					This link has expired or was revoked
				</h1>
				<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
					This shared report link is no longer available. Ask the report owner for a
					new link if you still need it.
				</p>
				<Link
					className="mt-6 inline-block font-medium text-foreground text-sm underline underline-offset-4 hover:text-muted-foreground"
					href={ROUTES.AUTH()}
				>
					Go to sign in
				</Link>
			</div>
		</main>
	);
}
