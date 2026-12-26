"use client";

import { reportStatusKeys } from "@reimbursex/i18n";
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Button,
	Grid,
	GridBody,
	GridCell,
	GridFooter,
	GridHead,
	GridHeader,
	GridRow,
	getPinningStyles,
	Input,
} from "@reimbursex/ui";
import { keepPreviousData } from "@tanstack/react-query";
import type {
	ColumnFiltersState,
	RowSelectionState,
	SortingState,
	Updater,
	VisibilityState,
} from "@tanstack/react-table";
import {
	flexRender,
	getCoreRowModel,
	useReactTable,
} from "@tanstack/react-table";
import { format } from "date-fns";
import {
	CheckCheckIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	DownloadIcon,
	IndianRupeeIcon,
	XIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsArrayOf, parseAsString, useQueryStates } from "nuqs";
import type React from "react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
	isDateRangeFilter,
	isMultiSelectFilter,
	isSelectFilter,
} from "@/components/data/filter-types";
import { AppFilterChips } from "@/components/filters/app-filter-chips";
import { COST_UNIT_COLORS } from "@/lib/colors/cost-units";
import { cn } from "@/lib/utils";
import { authClient } from "@/server/better-auth/client";
import { api } from "@/trpc/react";
import { ADMIN_REPORTS_PAGE_SIZE } from "../lib/constants";
import { createAdminReportsColumns } from "../lib/create-columns";
import { buildReportGridFilters } from "../lib/grid-filters";
import { buildReportGridSorting } from "../lib/grid-sorting";
import type { AdminReport } from "../lib/types";
import { AdminReportsGridToolbar } from "./admin-reports-grid-toolbar";

function AdminReportsGrid({
	className,
	...props
}: React.ComponentProps<"div">) {
	// translations
	const t = useTranslations("modules.admin.grid");
	const tCommon = useTranslations("common");
	const tColumns = useTranslations("modules.admin.columns");
	const tStatus = useTranslations("enums.reportStatus");

	// grid state
	const [page, setPage] = useState<number>(1);
	// Filters live in the URL (nuqs) — the single source of truth. Chips and
	// the table read the derived columnFilters; every change writes back here.
	const [filterUrl, setFilterUrl] = useQueryStates({
		amountMax: parseAsString.withDefault(""),
		amountMin: parseAsString.withDefault(""),
		costUnit: parseAsArrayOf(parseAsString).withDefault([]),
		from: parseAsString.withDefault(""),
		owner: parseAsString.withDefault(""),
		status: parseAsArrayOf(parseAsString).withDefault([]),
		to: parseAsString.withDefault(""),
		type: parseAsArrayOf(parseAsString).withDefault([]),
	});

	const columnFilters = useMemo<ColumnFiltersState>(() => {
		const filters: ColumnFiltersState = [];
		if (filterUrl.status.length > 0) {
			filters.push({
				id: "status",
				value: {
					filterType: "multiselect",
					operator: "in",
					value: filterUrl.status,
				},
			});
		}
		if (filterUrl.owner) {
			filters.push({
				id: "owner",
				value: { filterType: "select", operator: "is", value: filterUrl.owner },
			});
		}
		if (filterUrl.costUnit.length > 0) {
			filters.push({
				id: "costUnit",
				value: {
					filterType: "multiselect",
					operator: "in",
					value: filterUrl.costUnit,
				},
			});
		}
		if (filterUrl.from !== "" && filterUrl.to !== "") {
			filters.push({
				id: "createdAt",
				value: {
					filterType: "date-range",
					start: new Date(filterUrl.from),
					end: new Date(filterUrl.to),
					label: "",
				},
			});
		}
		return filters;
	}, [filterUrl]);

	const applyColumnFilters = (next: ColumnFiltersState) => {
		const status = next.find((f) => f.id === "status");
		const owner = next.find((f) => f.id === "owner");
		const costUnit = next.find((f) => f.id === "costUnit");
		const createdAt = next.find((f) => f.id === "createdAt");
		setFilterUrl({
			amountMax: null,
			amountMin: null,
			type: null,
			status:
				status && isMultiSelectFilter(status.value)
					? (status.value.value as string[])
					: null,
			owner:
				owner && isSelectFilter(owner.value) ? (owner.value.value as string) : null,
			costUnit:
				costUnit && isMultiSelectFilter(costUnit.value)
					? (costUnit.value.value as string[])
					: null,
			from:
				createdAt && isDateRangeFilter(createdAt.value)
					? createdAt.value.start.toISOString().slice(0, 10)
					: null,
			to:
				createdAt && isDateRangeFilter(createdAt.value)
					? createdAt.value.end.toISOString().slice(0, 10)
					: null,
		});
		setPage(1);
		setShowApproveConfirm(false);
		setShowPayRef(false);
		// Selection decision (documented): CLEARED on filter change — selected
		// rows may fall out of the filtered view, and a stale bulk action on
		// invisible money rows is the worse failure.
		setRowSelection({});
	};
	const [sorting, setSorting] = useState<SortingState>([]);
	const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});

	// queries
	const [filterOptions] = api.reportFilters.options.useSuspenseQuery();

	const queryFilters = useMemo(() => {
		const base = buildReportGridFilters(columnFilters);

		// Amount + type are URL-driven and server-backed; they never appear in
		// columnFilters because their semantics live outside TanStack's where.
		const rules = base?.rules ?? [];
		if (filterUrl.amountMin !== "" || filterUrl.amountMax !== "") {
			rules.push({
				field: "amount",
				op: "between",
				value: {
					max: filterUrl.amountMax === "" ? undefined : Number(filterUrl.amountMax),
					min: filterUrl.amountMin === "" ? undefined : Number(filterUrl.amountMin),
				},
			});
		}
		if (filterUrl.type.length > 0) {
			rules.push({
				field: "type",
				op: "in",
				value: filterUrl.type as Array<"FOOD" | "RECEIPT" | "TRAVEL">,
			});
		}
		return rules.length > 0 ? { logic: "and" as const, rules } : undefined;
	}, [columnFilters, filterUrl]);
	const querySorting = useMemo(() => buildReportGridSorting(sorting), [sorting]);

	const reportsQuery = api.report.list.useQuery(
		{
			scope: "all",
			filters: queryFilters,
			page,
			pageSize: ADMIN_REPORTS_PAGE_SIZE,
			sorting: querySorting,
		},
		{ placeholderData: keepPreviousData },
	);

	const { data } = reportsQuery;

	// grid
	const columns = useMemo(
		() =>
			createAdminReportsColumns({
				t: tColumns,
				costUnitOptions: filterOptions.costUnits.map((option) => ({
					...option,
					render: (costUnit) => (
						<span className="flex items-center gap-1.5 truncate whitespace-nowrap">
							<span
								className="block size-2 shrink-0 rounded-xs"
								style={{ backgroundColor: COST_UNIT_COLORS[option.color].fill }}
							/>

							<span className="text-muted-foreground">{costUnit.tag}</span>
							<span className="font-medium">{costUnit.title}</span>
						</span>
					),
					// `label` is the cost unit tag, so only the title has to be added
					// to make the option searchable by tag *and* title.
					searchValue: option.data.title,
				})),
				ownerOptions: filterOptions.owners.map((option) => ({
					...option,
					render: (owner) => (
						<span className="flex items-center gap-2">
							<Avatar className="size-5">
								<AvatarImage src={owner.image ?? undefined} />
								<AvatarFallback>{owner.name.charAt(0)}</AvatarFallback>
							</Avatar>
							<span>{owner.name}</span>
						</span>
					),
					// `label` is the owner name, so only the email has to be added.
					searchValue: option.data.email,
				})),
			}),
		[filterOptions, tColumns],
	);

	const grid = useReactTable<AdminReport>({
		autoResetPageIndex: false,
		manualFiltering: true,
		manualSorting: true,
		data: data?.reports ?? [],
		columns,
		state: {
			columnFilters,
			sorting,
			rowSelection,
			columnVisibility,
		},
		onColumnFiltersChange: (updater: Updater<ColumnFiltersState>) => {
			const next =
				typeof updater === "function" ? updater(columnFilters) : updater;
			applyColumnFilters(next);
		},
		onRowSelectionChange: setRowSelection,
		onSortingChange: (updater: Updater<SortingState>) => {
			const next = typeof updater === "function" ? updater(sorting) : updater;
			setSorting(next);
			setPage(1);
		},
		onColumnVisibilityChange: setColumnVisibility,
		getCoreRowModel: getCoreRowModel(),
	});

	const visibleColumnCount = grid.getVisibleFlatColumns().length;
	const selectedRows = grid.getSelectedRowModel().rows;
	const selectedIds = selectedRows.map((row) => row.original.id);
	const session = authClient.useSession();
	const organizations = authClient.useListOrganizations();
	const orgName =
		organizations.data?.find(
			(org) => org.id === session.data?.session.activeOrganizationId,
		)?.name ?? "";
	const [showApproveConfirm, setShowApproveConfirm] = useState(false);
	const [showPayRef, setShowPayRef] = useState(false);
	const [payRef, setPayRef] = useState("");
	const utils = api.useUtils();
	const bulkMutation = api.report.bulkTransition.useMutation({
		onSuccess: (res) => {
			setRowSelection({});
			setShowApproveConfirm(false);
			setShowPayRef(false);
			setPayRef("");
			void utils.report.list.invalidate();
			if (res.updatedCount > 0) {
				toast.success(
					`Updated ${res.updatedCount} report${res.updatedCount === 1 ? "" : "s"}${res.skippedCount > 0 ? ` (${res.skippedCount} skipped)` : ""}.`,
				);
			} else if (res.errors.length > 0) {
				toast.error(res.errors[0]);
			}
		},
		onError: (err) => toast.error(err.message),
	});

	function exportSelectedCsv() {
		const header = [
			"Tag",
			"Title",
			"Status",
			"Owner",
			"Cost Center",
			"Amount (INR)",
		];
		const lines = selectedRows.map((row) => {
			const r = row.original;
			return [
				`#${r.tag}`,
				`"${r.title.replaceAll('"', '""')}"`,
				r.status,
				`"${r.owner.name.replaceAll('"', '""')}"`,
				`"${r.costUnit.tag} ${r.costUnit.title.replaceAll('"', '""')}"`,
				r.sum,
			].join(",");
		});
		const csv = [header.join(","), ...lines].join("\n");
		const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `replevy-selected-reports.csv`;
		link.click();
		URL.revokeObjectURL(url);
	}

	return (
		<div className={className} data-slot="admin-reports-grid" {...props}>
			<div className="container mb-2 flex max-w-none flex-wrap items-end justify-between gap-3">
				<div>
					<h1 className="font-medium text-2xl text-foreground">Reports</h1>
					{orgName ? (
						<p className="mt-2 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
							Reviewing as <bdi dir="ltr">{orgName}</bdi>
						</p>
					) : null}
				</div>
			</div>
			<AppFilterChips
				className="container"
				costUnitOptions={filterOptions.costUnits.map((option) => ({
					label: option.label,
					value: option.value,
				}))}
				formatDateRange={(from, to) =>
					`${format(new Date(from), "dd.MM.yyyy")} – ${format(new Date(to), "dd.MM.yyyy")}`
				}
				onPatch={(patch) => {
					setFilterUrl(patch);
					setPage(1);
					setRowSelection({});
					setShowApproveConfirm(false);
					setShowPayRef(false);
				}}
				ownerOptions={filterOptions.owners.map((option) => ({
					label: option.label,
					value: option.value,
				}))}
				// Literals, not the Prisma enum — see the note in
				// lib/report-transitions.ts: the enum drags the Prisma runtime
				// into the client bundle.
				statusOptions={(
					[
						"DRAFT",
						"PENDING_APPROVAL",
						"NEEDS_REVISION",
						"ACCEPTED",
						"REJECTED",
						"PAID",
					] as const
				).map((status) => ({
					label: tStatus(reportStatusKeys[status]),
					value: status,
				}))}
				typeOptions={[
					{ label: "RECEIPT", value: "RECEIPT" },
					{ label: "TRAVEL", value: "TRAVEL" },
					{ label: "FOOD", value: "FOOD" },
				]}
				values={{
					amountMax: filterUrl.amountMax,
					amountMin: filterUrl.amountMin,
					costUnit: filterUrl.costUnit,
					from: filterUrl.from,
					owner: filterUrl.owner || null,
					status: filterUrl.status,
					to: filterUrl.to,
					type: filterUrl.type,
				}}
			/>
			<AdminReportsGridToolbar className="container mt-3" table={grid} />
			{selectedIds.length > 0 ? (
				<div className="container mb-3">
					<div className="space-y-2 rounded-xl border border-border bg-surface-2 px-4 py-2.5 text-sm">
						<div className="flex flex-wrap items-center justify-between gap-3">
							<span className="font-mono text-xs uppercase tracking-[0.08em]">
								<bdi dir="ltr">{selectedIds.length} selected</bdi>
							</span>
							<div className="flex flex-wrap items-center gap-2">
								<Button
									disabled={bulkMutation.isPending}
									onClick={() => {
										setShowPayRef(false);
										setShowApproveConfirm((v) => !v);
									}}
									size="sm"
									variant="outline"
								>
									<CheckCheckIcon className="size-3.5" />
									Approve Selected
								</Button>
								<Button
									disabled={bulkMutation.isPending}
									onClick={() => {
										setShowApproveConfirm(false);
										setShowPayRef((v) => !v);
									}}
									size="sm"
									variant="outline"
								>
									<IndianRupeeIcon className="size-3.5" />
									Mark Selected Paid
								</Button>
								<Button onClick={exportSelectedCsv} size="sm" variant="outline">
									<DownloadIcon className="size-3.5" />
									Export CSV
								</Button>
								<Button onClick={() => setRowSelection({})} size="sm" variant="ghost">
									<XIcon className="size-3.5" />
									Clear
								</Button>
							</div>
						</div>
						{showApproveConfirm ? (
							<div className="flex flex-wrap items-center gap-2 border-border border-t pt-2.5">
								<span className="text-sm">
									Approve {selectedIds.length} selected report
									{selectedIds.length === 1 ? "" : "s"}?
								</span>
								<Button
									disabled={bulkMutation.isPending}
									onClick={() =>
										bulkMutation.mutate({ ids: selectedIds, status: "ACCEPTED" })
									}
									size="sm"
								>
									Approve selected
								</Button>
								<button
									className="font-medium text-sm underline underline-offset-4 hover:text-muted-foreground"
									onClick={() => setShowApproveConfirm(false)}
									type="button"
								>
									Cancel
								</button>
							</div>
						) : null}
						{showPayRef ? (
							<div className="flex flex-wrap items-end gap-2 border-border border-t pt-2.5">
								<div className="min-w-48 flex-1">
									<label
										className="mb-1.5 block font-medium text-[13px]"
										htmlFor="bulk-payout-reference"
									>
										Payout reference (optional)
									</label>
									<Input
										className="h-11 rounded-[6px] bg-secondary font-mono focus-visible:ring-2"
										id="bulk-payout-reference"
										onChange={(e) => setPayRef(e.target.value)}
										placeholder="UTR / reference"
										value={payRef}
									/>
								</div>
								<Button
									disabled={bulkMutation.isPending}
									onClick={() =>
										bulkMutation.mutate({
											ids: selectedIds,
											status: "PAID",
											payoutReference: payRef.trim() || undefined,
										})
									}
									size="sm"
								>
									Mark paid
								</Button>
								<button
									className="font-medium text-sm underline underline-offset-4 hover:text-muted-foreground"
									onClick={() => setShowPayRef(false)}
									type="button"
								>
									Cancel
								</button>
							</div>
						) : null}
					</div>
				</div>
			) : null}
			<div className="w-full overflow-x-auto">
				<Grid
					aria-busy={reportsQuery.isFetching}
					aria-label={tCommon("table.reports")}
					className={cn("border-t data-[loading=true]:opacity-50")}
					data-loading={reportsQuery.isFetching}
				>
					<GridHeader>
						{grid.getHeaderGroups().map((group) => (
							<GridRow className="border-b" key={group.id}>
								{group.headers.map((header) => {
									const sorted = header.column.getIsSorted();
									return (
										<GridHead
											aria-sort={
												header.column.getCanSort()
													? sorted === "asc"
														? "ascending"
														: sorted === "desc"
															? "descending"
															: "none"
													: undefined
											}
											className={cn(
												"p-0 font-mono text-[10px] text-muted-foreground uppercase tracking-[0.08em]",
												header.column.columnDef.meta?.hideOnMobile &&
													"hidden sm:table-cell",
											)}
											key={header.id}
											style={{ ...getPinningStyles(header.column) }}
										>
											{header.isPlaceholder
												? null
												: flexRender(header.column.columnDef.header, header.getContext())}
										</GridHead>
									);
								})}
							</GridRow>
						))}
					</GridHeader>
					<GridBody>
						{grid.getRowModel().rows?.length ? (
							grid.getRowModel().rows.map((row) => (
								<GridRow
									className={cn("group/row", row.getIsSelected() && "bg-surface-hover")}
									key={row.id}
								>
									{row.getVisibleCells().map((cell) => (
										<GridCell
											className={cn(
												cell.column.columnDef.meta?.hideOnMobile && "hidden sm:table-cell",
												cell.column.id === "amount" && "text-end",
											)}
											key={cell.id}
											style={{ ...getPinningStyles(cell.column) }}
										>
											{flexRender(cell.column.columnDef.cell, cell.getContext())}
										</GridCell>
									))}
								</GridRow>
							))
						) : (
							<GridRow>
								<GridCell className="h-24 text-center" colSpan={visibleColumnCount}>
									{reportsQuery.error && !data ? (
										<div className="flex flex-col items-center gap-2">
											<p className="font-medium text-destructive text-sm">
												{reportsQuery.error.message}
											</p>
											<Button
												onClick={() => void reportsQuery.refetch()}
												size="sm"
												variant="outline"
											>
												Retry
											</Button>
										</div>
									) : columnFilters.length > 0 ||
										filterUrl.amountMin !== "" ||
										filterUrl.amountMax !== "" ||
										filterUrl.type.length > 0 ? (
										<div className="flex flex-col items-center gap-2">
											<p className="font-medium text-sm">{t("noResults")}</p>
											<button
												className="font-medium text-sm underline underline-offset-4 hover:text-muted-foreground"
												onClick={() => applyColumnFilters([])}
												type="button"
											>
												Clear filters
											</button>
										</div>
									) : (
										<p className="font-medium text-muted-foreground text-sm">
											No reports awaiting review
										</p>
									)}
								</GridCell>
							</GridRow>
						)}
					</GridBody>
					<GridFooter>
						<GridRow>
							<GridCell colSpan={visibleColumnCount}>
								{/* The first render has no server response yet — there is no
							    meaningful page count to show or paginate against. */}
								{data === undefined ? null : (
									<div className="flex flex-wrap justify-between gap-4 border-border">
										<span
											aria-live="polite"
											className="font-mono text-muted-foreground text-xs tabular-nums"
											role="status"
										>
											{t("reportsCount", { count: data.pagination.totalCount })}
										</span>
										<div className="flex items-center justify-center gap-2">
											<span className="me-2 font-mono text-muted-foreground text-xs tabular-nums">
												{t("pageIndicator", {
													current: page,
													total: data.pagination.pageCount,
												})}
											</span>
											<Button
												aria-label={t("previousPage")}
												disabled={page <= 1}
												onClick={() => setPage((current) => current - 1)}
												size={"icon-sm"}
												variant={"outline"}
											>
												<ChevronLeftIcon className="rtl:-scale-x-100" />
											</Button>
											<Button
												aria-label={t("nextPage")}
												disabled={page >= data.pagination.pageCount}
												onClick={() => setPage((current) => current + 1)}
												size={"icon-sm"}
												variant={"outline"}
											>
												<ChevronRightIcon className="rtl:-scale-x-100" />
											</Button>
										</div>
									</div>
								)}
							</GridCell>
						</GridRow>
					</GridFooter>
				</Grid>
			</div>
		</div>
	);
}

export { AdminReportsGrid };
