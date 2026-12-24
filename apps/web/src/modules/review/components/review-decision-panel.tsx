"use client";

import type { ReportStatus } from "@reimbursex/db";
import {
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
	Input,
	Textarea,
} from "@reimbursex/ui";
import { EllipsisIcon, Share2Icon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { canAdminTransition } from "@/lib/report-transitions";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";
import type { ReviewReport } from "./review-types";

/**
 * Reviewer decision panel (DESIGN-DIRECTION-v2b §9.8): Bone card in the right
 * rail below the audit trail. Decisions are inline — no modals, no
 * window.prompt. Approve is the single Espresso pill; revision/reject/mark-
 * paid are outline pills. Reject expands an inline reason confirm; mark-paid
 * expands an inline payout-reference field (composed from the existing
 * setPayoutReference + transition endpoints — the transition schema has no
 * ref/reason fields, so a reviewer note/reason posts as an audit comment).
 */
function ReviewDecisionPanel({
	className,
	reportId,
	...props
}: React.ComponentProps<"section"> & { reportId: string }) {
	const tHeader = useTranslations("modules.review.header");
	const tNavbar = useTranslations("modules.review.navbar");
	const utils = api.useUtils();
	const panelRef = useRef<HTMLElement>(null);

	const reviewQuery = api.report.review.useQuery({ id: reportId });
	const insightsQuery = api.report.insights.useQuery({ id: reportId });
	const shareQuery = api.report.getShareLink.useQuery({ id: reportId });

	const [notes, setNotes] = useState("");
	const [rejectOpen, setRejectOpen] = useState(false);
	const [rejectReason, setRejectReason] = useState("");
	const [payOpen, setPayOpen] = useState(false);
	const [payRef, setPayRef] = useState("");

	const report: Pick<ReviewReport, "id" | "status"> | undefined =
		reviewQuery.data?.report;
	const status = report?.status;
	const expenseCount = reviewQuery.data?.expenses.length ?? 0;

	const canApprove =
		status !== undefined &&
		canAdminTransition(status, "ACCEPTED") &&
		expenseCount > 0;
	const approveBlockedNoExpenses =
		status !== undefined &&
		canAdminTransition(status, "ACCEPTED") &&
		expenseCount === 0;
	const canRevise =
		status !== undefined && canAdminTransition(status, "NEEDS_REVISION");
	const canReject =
		status !== undefined && canAdminTransition(status, "REJECTED");
	const canPay = status !== undefined && canAdminTransition(status, "PAID");

	useEffect(() => {
		if (payOpen && insightsQuery.data?.payoutReference) {
			setPayRef(insightsQuery.data.payoutReference);
		}
	}, [payOpen, insightsQuery.data?.payoutReference]);

	const transitionMutation = api.report.transition.useMutation({
		onMutate: () => {
			toast.info(tHeader("statusUpdating"));
		},
		onSuccess: () => {
			toast.success(tHeader("statusUpdated"));
			setRejectOpen(false);
			setPayOpen(false);
			setNotes("");
			setRejectReason("");
			void utils.report.review.invalidate({ id: reportId });
			void utils.report.financialSummary.invalidate({ id: reportId });
			void utils.report.insights.invalidate({ id: reportId });
			void utils.audit.history.invalidate({ id: reportId });
		},
		onError: () => {
			toast.error(tHeader("statusUpdateError"));
		},
	});

	const commentMutation = api.audit.addComment.useMutation({
		onError: () => {
			toast.error(tHeader("statusUpdateError"));
		},
	});

	const setRefMutation = api.report.setPayoutReference.useMutation({
		onError: () => {
			toast.error(tHeader("statusUpdateError"));
		},
	});

	const busy =
		transitionMutation.isPending ||
		commentMutation.isPending ||
		setRefMutation.isPending;

	async function postNote(text: string): Promise<boolean> {
		const trimmed = text.trim();
		if (!trimmed) return true;
		try {
			await commentMutation.mutateAsync({ id: reportId, text: trimmed });
			return true;
		} catch {
			return false;
		}
	}

	async function decide(target: ReportStatus) {
		if (!report) return;
		if (!(await postNote(notes))) return;
		transitionMutation.mutate({
			id: report.id,
			status: target,
			notify: target !== "PENDING_APPROVAL",
		});
	}

	async function confirmReject() {
		if (!report) return;
		if (!(await postNote(rejectReason))) return;
		transitionMutation.mutate({
			id: report.id,
			status: "REJECTED",
			notify: true,
		});
	}

	async function confirmPay() {
		if (!report) return;
		const ref = payRef.trim();
		if (!ref) return;
		try {
			await setRefMutation.mutateAsync({ id: report.id, payoutReference: ref });
		} catch {
			return;
		}
		if (!(await postNote(notes))) return;
		transitionMutation.mutate({
			id: report.id,
			status: "PAID",
			notify: true,
		});
	}

	function scrollToPanel() {
		panelRef.current?.scrollIntoView({ behavior: "auto", block: "center" });
	}

	if (reviewQuery.isPending || !status) {
		return null;
	}

	if (
		!canApprove &&
		!approveBlockedNoExpenses &&
		!canRevise &&
		!canReject &&
		!canPay
	) {
		return null;
	}

	return (
		<>
			<section
				className={cn(
					"mx-8 mb-8 rounded-2xl border border-border bg-surface-2 p-5",
					className,
				)}
				data-slot="review-decision-panel"
				ref={panelRef}
				{...props}
			>
				<div>
					<label
						className="mb-1.5 block font-medium text-[13px] text-foreground"
						htmlFor="reviewer-notes"
					>
						Reviewer notes
					</label>
					<Textarea
						className="min-h-12 rounded-[6px] bg-secondary focus-visible:ring-2"
						id="reviewer-notes"
						onChange={(e) => setNotes(e.target.value)}
						placeholder="Add a note for this decision…"
						rows={2}
						value={notes}
					/>
				</div>

				<div className="mt-4 flex flex-col gap-2">
					{canApprove ? (
						<Button
							className="h-11 w-full"
							disabled={busy}
							onClick={() => void decide("ACCEPTED")}
							type="button"
						>
							{tHeader("acceptAction")}
						</Button>
					) : null}

					{approveBlockedNoExpenses ? (
						<p className="text-muted-foreground text-sm">
							Add at least one expense before approving.
						</p>
					) : null}

					{canRevise ? (
						<Button
							className="h-11 w-full"
							disabled={busy}
							onClick={() => void decide("NEEDS_REVISION")}
							type="button"
							variant="outline"
						>
							{tHeader("needsRevisionAction")}
						</Button>
					) : null}

					{canReject ? (
						<Button
							className="h-11 w-full hover:border-destructive/40 hover:text-destructive"
							disabled={busy}
							onClick={() => {
								setPayOpen(false);
								setRejectOpen((v) => !v);
							}}
							type="button"
							variant="outline"
						>
							{tHeader("rejectAction")}
						</Button>
					) : null}

					{canPay ? (
						<Button
							className="h-11 w-full"
							disabled={busy}
							onClick={() => {
								setRejectOpen(false);
								setPayOpen((v) => !v);
							}}
							type="button"
							variant="outline"
						>
							{tHeader("markPaidAction")}
						</Button>
					) : null}
				</div>

				{rejectOpen && canReject ? (
					<div className="mt-4 space-y-2 border-border border-t pt-4">
						<p className="font-medium text-sm">Reject this report? Add a reason.</p>
						<Textarea
							aria-label="Rejection reason"
							className="min-h-12 rounded-[6px] bg-secondary focus-visible:ring-2"
							onChange={(e) => setRejectReason(e.target.value)}
							placeholder="Reason for the requester…"
							rows={3}
							value={rejectReason}
						/>
						<div className="flex items-center gap-3 pt-1">
							<Button
								className="border-destructive/40 text-destructive hover:bg-destructive/5 hover:text-destructive"
								disabled={busy || rejectReason.trim() === ""}
								onClick={() => void confirmReject()}
								size="sm"
								type="button"
								variant="outline"
							>
								{tHeader("rejectAction")}
							</Button>
							<button
								className="font-medium text-sm underline underline-offset-4 hover:text-muted-foreground"
								onClick={() => setRejectOpen(false)}
								type="button"
							>
								Cancel
							</button>
						</div>
					</div>
				) : null}

				{payOpen && canPay ? (
					<div className="mt-4 space-y-2 border-border border-t pt-4">
						<label
							className="block font-medium text-[13px]"
							htmlFor="payout-reference"
						>
							Payout reference
						</label>
						<Input
							className="h-11 rounded-[6px] bg-secondary font-mono focus-visible:ring-2"
							id="payout-reference"
							onChange={(e) => setPayRef(e.target.value)}
							placeholder="UTR / payout reference"
							value={payRef}
						/>
						<div className="flex items-center gap-3 pt-1">
							<Button
								className="h-11"
								disabled={busy || payRef.trim() === ""}
								onClick={() => void confirmPay()}
								type="button"
							>
								{tHeader("markPaidAction")}
							</Button>
							<button
								className="font-medium text-sm underline underline-offset-4 hover:text-muted-foreground"
								onClick={() => setPayOpen(false)}
								type="button"
							>
								Cancel
							</button>
						</div>
					</div>
				) : null}

				{shareQuery.data?.path ? (
					<div className="mt-4 border-border border-t pt-4">
						<ShareAuditLinkButton disabled={busy} path={shareQuery.data.path} />
					</div>
				) : null}
			</section>

			{/* Mobile sticky action bar (<640px): primary full-width + overflow */}
			<div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-border border-t bg-card p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden">
				{canApprove ? (
					<Button
						className="h-12 flex-1"
						disabled={busy}
						onClick={() => void decide("ACCEPTED")}
						type="button"
					>
						{tHeader("acceptAction")}
					</Button>
				) : canPay ? (
					<Button
						className="h-12 flex-1"
						disabled={busy}
						onClick={() => {
							setRejectOpen(false);
							setPayOpen(true);
							scrollToPanel();
						}}
						type="button"
						variant="outline"
					>
						{tHeader("markPaidAction")}
					</Button>
				) : (
					<Link
						className="flex h-12 flex-1 items-center justify-center font-medium text-sm underline underline-offset-4"
						href={ROUTES.ADMIN_REVIEW_OVERVIEW()}
					>
						{tNavbar("breadcrumbReports")}
					</Link>
				)}
				<DropdownMenu>
					<DropdownMenuTrigger
						render={
							<Button
								aria-label="More review actions"
								size="icon-lg"
								variant="outline"
							/>
						}
					>
						<EllipsisIcon />
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end" className="w-56">
						{canRevise ? (
							<DropdownMenuItem
								disabled={busy}
								onClick={() => void decide("NEEDS_REVISION")}
							>
								{tHeader("needsRevisionAction")}
							</DropdownMenuItem>
						) : null}
						{canReject ? (
							<DropdownMenuItem
								disabled={busy}
								onClick={() => {
									setPayOpen(false);
									setRejectOpen(true);
									scrollToPanel();
								}}
							>
								{tHeader("rejectAction")}
							</DropdownMenuItem>
						) : null}
						{canPay && canApprove ? (
							<DropdownMenuItem
								disabled={busy}
								onClick={() => {
									setRejectOpen(false);
									setPayOpen(true);
									scrollToPanel();
								}}
							>
								{tHeader("markPaidAction")}
							</DropdownMenuItem>
						) : null}
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</>
	);
}

function ShareAuditLinkButton({
	path,
	disabled,
}: {
	path: string;
	disabled?: boolean;
}) {
	async function handleCopy() {
		await navigator.clipboard.writeText(`${window.location.origin}${path}`);
		toast.success("Verified read-only audit link copied!");
	}

	return (
		<Button
			className="w-full"
			disabled={disabled}
			onClick={() => void handleCopy()}
			type="button"
			variant="outline"
		>
			<Share2Icon className="size-4" />
			Share audit link
		</Button>
	);
}

export { ReviewDecisionPanel };
