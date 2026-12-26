"use client";

import {
	Badge,
	Button,
	Input,
	SegmentedControl,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
	SidebarTrigger,
	Skeleton,
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
	Textarea,
} from "@reimbursex/ui";
import { format } from "date-fns";
import { ArrowRightIcon, CheckIcon, PlusIcon, XIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { CurrencyAmount } from "@/components/currency-amount";
import {
	ElasticScroll,
	FloatingSelectionToolbar,
	SkeletonCrossfade,
	SwipeActionRow,
} from "@/components/motion";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";

/**
 * Pre-spend (DESIGN-DIRECTION-v2b §9.9): Duna Linen member request form +
 * terrazzo list; admins approve/reject inline (reject opens a reason field;
 * the existing review endpoint already accepts reviewNote). Converted rows
 * link to their draft report (terminal for decisions).
 */
export default function PreSpendPage() {
	const t = useTranslations("modules.preSpend");
	const router = useRouter();
	const utils = api.useUtils();
	const { data: requests = [], isLoading } = api.preSpend.list.useQuery();
	const { data: costUnitsData } = api.costUnit.list.useQuery({});
	const costUnits = costUnitsData?.costUnits ?? [];

	const [title, setTitle] = useState("");
	const [purpose, setPurpose] = useState("");
	const [estimatedAmount, setEstimatedAmount] = useState("");
	const [currency, setCurrency] = useState("INR");
	const [costCenterId, setCostCenterId] = useState("");
	const [statusFilter, setStatusFilter] = useState<string>("ALL");
	const [formOpen, setFormOpen] = useState(false);
	const [rejectingId, setRejectingId] = useState<string | null>(null);
	const [rejectNote, setRejectNote] = useState("");

	const filteredRequests =
		statusFilter === "ALL"
			? requests
			: requests.filter((r) => r.status === statusFilter);

	const pendingCount = requests.filter((r) => r.status === "PENDING").length;
	const approvedCount = requests.filter((r) => r.status === "APPROVED").length;
	const convertedCount = requests.filter((r) => r.status === "CONVERTED").length;

	const createMutation = api.preSpend.create.useMutation({
		onSuccess: () => {
			toast.success(t("toasts.submitted"));
			setTitle("");
			setPurpose("");
			setEstimatedAmount("");
			setFormOpen(false);
			void utils.preSpend.list.invalidate();
		},
		onError: (e) => toast.error(e.message),
	});

	const reviewMutation = api.preSpend.review.useMutation({
		onSuccess: () => {
			toast.success(t("toasts.updated"));
			setRejectingId(null);
			setRejectNote("");
			void utils.preSpend.list.invalidate();
		},
		onError: (e) => toast.error(e.message),
	});

	const convertMutation = api.preSpend.convertToReport.useMutation({
		onSuccess: ({ reportId }) => {
			toast.success(t("toasts.converted"));
			router.push(`/reports/${reportId}`);
		},
		onError: (e) => toast.error(e.message),
	});

	const headClass =
		"font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground";

	function statusBadge(status: string) {
		// Pre-spend has its own 4-value ramp (PENDING/APPROVED/CONVERTED/
		// REJECTED) outside report statuses — dots reuse status ink tokens.
		const map: Record<string, { dot: string; label: string; className: string }> =
			{
				PENDING: {
					dot: "bg-status-pending",
					label: t("status.pending"),
					className: "text-status-pending-ink",
				},
				APPROVED: {
					dot: "bg-status-accepted",
					label: t("status.approved"),
					className: "text-status-accepted-ink",
				},
				CONVERTED: {
					dot: "bg-status-paid",
					label: t("status.converted"),
					className: "text-foreground",
				},
				REJECTED: {
					dot: "bg-destructive",
					label: t("status.rejected"),
					className: "text-destructive",
				},
			};
		const s = map[status] ?? {
			dot: "bg-status-draft",
			label: status,
			className: "text-muted-foreground",
		};
		return (
			<span
				className={cn(
					"inline-flex h-5 items-center gap-1.5 rounded-full bg-surface-2 px-2 font-medium text-xs",
					s.className,
				)}
			>
				<span aria-hidden="true" className={cn("size-2 rounded-full", s.dot)} />
				{s.label}
			</span>
		);
	}

	return (
		<div>
			<div className="flex h-11 items-center gap-2 border-base-200 border-b px-4 md:hidden">
				<SidebarTrigger className="shrink-0" />
				<span className="font-medium text-sm">{t("title")}</span>
			</div>
			<div className="mx-auto max-w-5xl space-y-8 p-6">
				<div className="flex flex-wrap items-start justify-between gap-4">
					<div>
						<h1 className="font-medium text-2xl text-foreground">{t("title")}</h1>
						<p className="mt-2 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
							<bdi dir="ltr">{t("requestCount", { count: requests.length })}</bdi>
						</p>
						<p className="mt-3 max-w-xl text-muted-foreground text-sm leading-relaxed">
							{t("subtitle")}
						</p>
					</div>
					<Button
						className="h-11"
						onClick={() => setFormOpen((v) => !v)}
						type="button"
					>
						<PlusIcon className="size-4" />
						{t("newRequest")}
					</Button>
				</div>

				{formOpen ? (
					<form
						className="grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2"
						data-tour="prespend-form"
						onSubmit={(e) => {
							e.preventDefault();
							const amt = Number.parseFloat(estimatedAmount);
							if (!title.trim() || !Number.isFinite(amt) || amt <= 0) {
								toast.error(t("form.validationError"));
								return;
							}
							createMutation.mutate({
								title: title.trim(),
								purpose: purpose.trim() || undefined,
								estimatedAmount: amt,
								currency,
								costCenterId: costCenterId || undefined,
							});
						}}
					>
						<div>
							<label
								className="mb-1.5 block font-medium text-[13px] text-foreground"
								htmlFor="ps-title"
							>
								{t("form.titleLabel")}
							</label>
							<Input
								className="h-12 rounded-[6px] bg-secondary focus-visible:ring-2"
								id="ps-title"
								onChange={(e) => setTitle(e.target.value)}
								placeholder={t("form.titlePlaceholder")}
								required
								value={title}
							/>
						</div>
						<div>
							<label
								className="mb-1.5 block font-medium text-[13px] text-foreground"
								htmlFor="ps-amount"
							>
								{t("form.amountLabel")}
							</label>
							<div className="flex gap-2">
								<Input
									className="h-12 rounded-[6px] bg-secondary font-mono tabular-nums focus-visible:ring-2"
									id="ps-amount"
									min="1"
									onChange={(e) => setEstimatedAmount(e.target.value)}
									placeholder="8500"
									required
									step="0.01"
									type="number"
									value={estimatedAmount}
								/>
								<Select onValueChange={(v) => setCurrency(v ?? "INR")} value={currency}>
									<SelectTrigger
										aria-label={t("form.currencyLabel")}
										className="h-12 w-24 shrink-0 rounded-[6px]"
									>
										<SelectValue />
									</SelectTrigger>
									<SelectContent>
										{["INR", "USD", "EUR", "GBP", "AED", "SGD"].map((c) => (
											<SelectItem key={c} value={c}>
												{c}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						</div>
						<div>
							<label
								className="mb-1.5 block font-medium text-[13px] text-foreground"
								htmlFor="ps-cc"
							>
								{t("form.costUnitLabel")}
							</label>
							<Select
								onValueChange={(v) => setCostCenterId(v ?? "")}
								value={costCenterId}
							>
								<SelectTrigger className="h-12 w-full rounded-[6px]" id="ps-cc">
									<SelectValue placeholder={t("form.costUnitPlaceholder")} />
								</SelectTrigger>
								<SelectContent>
									{costUnits.map((cc: { id: string; tag: string; title: string }) => (
										<SelectItem key={cc.id} value={cc.id}>
											{cc.tag} · {cc.title}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
						<div>
							<label
								className="mb-1.5 block font-medium text-[13px] text-foreground"
								htmlFor="ps-purpose"
							>
								{t("form.purposeLabel")}
							</label>
							<Textarea
								className="min-h-12 rounded-[6px] bg-secondary focus-visible:ring-2"
								id="ps-purpose"
								onChange={(e) => setPurpose(e.target.value)}
								placeholder={t("form.purposePlaceholder")}
								value={purpose}
							/>
						</div>
						<div className="flex items-center gap-3 sm:col-span-2">
							<Button
								className="h-11"
								disabled={createMutation.isPending}
								type="submit"
							>
								{createMutation.isPending ? t("form.submitting") : t("form.submit")}
							</Button>
							<button
								className="font-medium text-destructive text-sm underline underline-offset-4"
								onClick={() => setFormOpen(false)}
								type="button"
							>
								{t("form.cancel")}
							</button>
						</div>
					</form>
				) : null}

				<div className="grid gap-3 sm:grid-cols-3">
					<div className="rounded-2xl border border-border bg-surface-2 p-5">
						<p className="text-[13px] text-muted-foreground">
							{t("stats.pendingReview")}
						</p>
						<p className="mt-2 font-mono text-3xl text-foreground tabular-nums">
							<bdi dir="ltr">{pendingCount}</bdi>
						</p>
					</div>
					<div className="rounded-2xl border border-border bg-surface-2 p-5">
						<p className="text-[13px] text-muted-foreground">
							{t("stats.approvedReady")}
						</p>
						<p className="mt-2 font-mono text-3xl text-foreground tabular-nums">
							<bdi dir="ltr">{approvedCount}</bdi>
						</p>
					</div>
					<div className="rounded-2xl border border-border bg-surface-2 p-5">
						<p className="text-[13px] text-muted-foreground">
							{t("stats.convertedClaims")}
						</p>
						<p className="mt-2 font-mono text-3xl text-foreground tabular-nums">
							<bdi dir="ltr">{convertedCount}</bdi>
						</p>
					</div>
				</div>

				<div className="space-y-3" data-tour="prespend-list">
					<div className="flex flex-wrap items-center justify-between gap-2">
						<h2 className="font-medium text-base text-foreground">
							{t("list.heading")}
						</h2>
						<SegmentedControl
							aria-label={t("list.filterAria")}
							onValueChange={setStatusFilter}
							options={[
								{ value: "ALL", label: t("filters.all") },
								{ value: "PENDING", label: t("filters.pending") },
								{ value: "APPROVED", label: t("filters.approved") },
								{ value: "CONVERTED", label: t("filters.converted") },
								{ value: "REJECTED", label: t("filters.rejected") },
							]}
							value={statusFilter}
						/>
					</div>

					<SkeletonCrossfade
						isLoading={isLoading}
						skeleton={
							<div aria-busy="true" className="space-y-2" role="status">
								<Skeleton className="h-12 w-full" />
								<Skeleton className="h-12 w-full" />
								<Skeleton className="h-12 w-full" />
							</div>
						}
					>
						{filteredRequests.length === 0 ? (
							<div className="flex flex-col items-center gap-2 rounded-2xl border border-dashed px-6 py-12 text-center">
								<p className="font-medium text-sm">
									{requests.length === 0 ? t("list.emptyAll") : t("list.emptyFiltered")}
								</p>
								{requests.length === 0 ? (
									<Button
										className="mt-2 h-11"
										onClick={() => setFormOpen(true)}
										type="button"
									>
										<PlusIcon className="size-4" />
										{t("newRequest")}
									</Button>
								) : null}
							</div>
						) : (
							<>
								{/* Desktop terrazzo table (≥640px) */}
								<ElasticScroll className="hidden max-h-[65vh] sm:block">
									<FloatingSelectionToolbar>
										<Table aria-label={t("list.tableAria")}>
											<TableCaption className="sr-only">
												{t("list.tableCaption")}
											</TableCaption>
											<TableHeader>
												<TableRow>
													<TableHead className={headClass}>{t("table.title")}</TableHead>
													<TableHead className={headClass}>{t("table.status")}</TableHead>
													<TableHead className={cn(headClass, "text-end")}>
														{t("table.estimated")}
													</TableHead>
													<TableHead className={headClass}>{t("table.costUnit")}</TableHead>
													<TableHead className={headClass}>{t("table.submitted")}</TableHead>
													<TableHead className={cn(headClass, "text-end")}>
														{t("table.actions")}
													</TableHead>
												</TableRow>
											</TableHeader>
											<TableBody>
												{filteredRequests.map((req) => (
													<TableRow key={req.id}>
														<TableCell className="max-w-[260px] whitespace-normal">
															<p className="font-medium text-foreground text-sm">
																{req.title}
															</p>
															{req.purpose ? (
																<p className="mt-0.5 line-clamp-2 text-muted-foreground text-xs">
																	{req.purpose}
																</p>
															) : null}
															{req.reviewNote ? (
																<p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
																	{req.reviewNote}
																</p>
															) : null}
														</TableCell>
														<TableCell className="whitespace-nowrap">
															{statusBadge(req.status)}
														</TableCell>
														<TableCell className="whitespace-nowrap text-end font-mono tabular-nums">
															<bdi dir="ltr">
																<CurrencyAmount
																	amount={req.estimatedAmount}
																	baseCurrency={req.currency}
																/>
															</bdi>
														</TableCell>
														<TableCell className="whitespace-nowrap">
															{req.costCenter ? (
																<Badge className="font-mono" variant="outline">
																	{req.costCenter.tag}
																</Badge>
															) : (
																<span className="text-muted-foreground">—</span>
															)}
														</TableCell>
														<TableCell className="whitespace-nowrap font-mono text-muted-foreground text-xs tabular-nums">
															<bdi dir="ltr">{format(req.createdAt, "dd.MM.yyyy")}</bdi>
														</TableCell>
														<TableCell className="whitespace-nowrap text-end">
															<RequestActions
																convertPending={convertMutation.isPending}
																onApprove={() =>
																	reviewMutation.mutate({ id: req.id, decision: "APPROVED" })
																}
																onConvert={() => convertMutation.mutate({ id: req.id })}
																onRejectToggle={() => {
																	setRejectingId(rejectingId === req.id ? null : req.id);
																	setRejectNote("");
																}}
																onViewReport={() =>
																	router.push(`/reports/${req.convertedReportId}`)
																}
																req={req}
																reviewPending={reviewMutation.isPending}
															/>
														</TableCell>
													</TableRow>
												))}
											</TableBody>
										</Table>
									</FloatingSelectionToolbar>
								</ElasticScroll>

								{/* Mobile card list (<640px) */}
								<ul className="space-y-3 sm:hidden">
									{filteredRequests.map((req) => (
										<li key={req.id}>
											<SwipeActionRow
												actionLabel={
													req.status === "PENDING" ? t("actions.approve") : t("actions.open")
												}
												actionTone="primary"
												onAction={() => {
													if (req.status === "PENDING") {
														reviewMutation.mutate({
															id: req.id,
															decision: "APPROVED",
														});
													} else if (req.convertedReportId) {
														router.push(`/reports/${req.convertedReportId}`);
													}
												}}
											>
												<div className="rounded-2xl border border-border bg-card p-4">
													<div className="flex items-start justify-between gap-3">
														<p className="font-medium text-foreground text-sm">{req.title}</p>
														{statusBadge(req.status)}
													</div>
													{req.purpose ? (
														<p className="mt-1 text-muted-foreground text-xs">
															{req.purpose}
														</p>
													) : null}
													<div className="mt-2 flex items-baseline justify-between gap-3 font-mono text-muted-foreground text-xs">
														<span>
															<bdi dir="ltr">{format(req.createdAt, "dd.MM.yyyy")}</bdi>
															{req.costCenter ? ` · ${req.costCenter.tag}` : ""}
														</span>
														<bdi
															className="font-mono text-foreground text-sm tabular-nums"
															dir="ltr"
														>
															<CurrencyAmount
																amount={req.estimatedAmount}
																baseCurrency={req.currency}
															/>
														</bdi>
													</div>
													<div className="mt-3">
														<RequestActions
															convertPending={convertMutation.isPending}
															onApprove={() =>
																reviewMutation.mutate({ id: req.id, decision: "APPROVED" })
															}
															onConvert={() => convertMutation.mutate({ id: req.id })}
															onRejectToggle={() => {
																setRejectingId(rejectingId === req.id ? null : req.id);
																setRejectNote("");
															}}
															onViewReport={() =>
																router.push(`/reports/${req.convertedReportId}`)
															}
															req={req}
															reviewPending={reviewMutation.isPending}
														/>
													</div>
												</div>
											</SwipeActionRow>
										</li>
									))}
								</ul>

								{/* Inline reject reason (shared row under the table / cards) */}
								{rejectingId ? (
									<div className="space-y-2 rounded-2xl border border-border bg-surface-2 p-4">
										<p className="font-medium text-sm">{t("rejectModal.prompt")}</p>
										<Textarea
											aria-label={t("rejectModal.ariaLabel")}
											className="min-h-12 rounded-[6px] bg-card focus-visible:ring-2"
											onChange={(e) => setRejectNote(e.target.value)}
											placeholder={t("rejectModal.placeholder")}
											rows={3}
											value={rejectNote}
										/>
										<div className="flex items-center gap-3">
											<Button
												className="border-destructive/40 text-destructive hover:bg-destructive/5 hover:text-destructive"
												disabled={reviewMutation.isPending || rejectNote.trim() === ""}
												onClick={() =>
													reviewMutation.mutate({
														id: rejectingId,
														decision: "REJECTED",
														reviewNote: rejectNote.trim(),
													})
												}
												size="sm"
												type="button"
												variant="outline"
											>
												{t("rejectModal.confirm")}
											</Button>
											<button
												className="font-medium text-sm underline underline-offset-4 hover:text-muted-foreground"
												onClick={() => setRejectingId(null)}
												type="button"
											>
												{t("rejectModal.cancel")}
											</button>
										</div>
									</div>
								) : null}
							</>
						)}
					</SkeletonCrossfade>
				</div>
			</div>
		</div>
	);
}

type PreSpendRequest = {
	id: string;
	title: string;
	status: string;
	estimatedAmount: number;
	currency: string;
	purpose?: string | null;
	reviewNote?: string | null;
	createdAt: Date;
	costCenter?: { tag: string; title: string } | null;
	convertedReportId?: string | null;
	requester: { name: string };
};

function RequestActions({
	req,
	onApprove,
	onRejectToggle,
	onConvert,
	onViewReport,
	reviewPending,
	convertPending,
}: {
	req: PreSpendRequest;
	onApprove: () => void;
	onRejectToggle: () => void;
	onConvert: () => void;
	onViewReport: () => void;
	reviewPending: boolean;
	convertPending: boolean;
}) {
	const t = useTranslations("modules.preSpend.actions");
	if (req.status === "PENDING") {
		return (
			<div className="inline-flex items-center justify-end gap-1.5">
				<Button
					className="whitespace-nowrap"
					disabled={reviewPending}
					onClick={onApprove}
					size="sm"
					type="button"
				>
					<CheckIcon className="size-3.5" />
					{t("approve")}
				</Button>
				<Button
					className="whitespace-nowrap hover:border-destructive/40 hover:text-destructive"
					disabled={reviewPending}
					onClick={onRejectToggle}
					size="sm"
					type="button"
					variant="outline"
				>
					<XIcon className="size-3.5" />
					{t("reject")}
				</Button>
			</div>
		);
	}
	if (req.status === "APPROVED") {
		return (
			<Button
				className="whitespace-nowrap"
				disabled={convertPending}
				onClick={onConvert}
				size="sm"
				type="button"
				variant="outline"
			>
				{t("convertToReport")}
				<ArrowRightIcon className="size-3.5" />
			</Button>
		);
	}
	if (req.status === "CONVERTED" && req.convertedReportId) {
		return (
			<Button
				className="whitespace-nowrap"
				onClick={onViewReport}
				size="sm"
				type="button"
				variant="outline"
			>
				{t("viewReport")}
				<ArrowRightIcon className="size-3.5" />
			</Button>
		);
	}
	return null;
}
