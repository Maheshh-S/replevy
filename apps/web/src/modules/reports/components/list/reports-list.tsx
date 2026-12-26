"use client";

import type { ReportStatus } from "@reimbursex/db";
import {
	Button,
	SheetTrigger,
	StatusBadge,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@reimbursex/ui";
import {
	type ColumnFiltersState,
	type ExpandedState,
	flexRender,
	getCoreRowModel,
	getExpandedRowModel,
	getGroupedRowModel,
	type RowSelectionState,
	type SortingState,
	type Updater,
	useReactTable,
	type VisibilityState,
} from "@tanstack/react-table";
import { format } from "date-fns";
import {
	ArrowUpDownIcon,
	ChevronDownIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	ChevronUpIcon,
	PlusIcon,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { parseAsArrayOf, parseAsString, useQueryStates } from "nuqs";
import { useMemo, useState } from "react";
import { CurrencyAmount } from "@/components/currency-amount";
import {
	isDateRangeFilter,
	isMultiSelectFilter,
} from "@/components/data/filter-types";
import { ListGroupToggle } from "@/components/list";
import { reportStatusLabel } from "@/lib/i18n-labels";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { CreateReport } from "@/modules/report/components";
import { api } from "@/trpc/react";
import { createColumns } from "./reports-list-columns";
import { ReportsListEmpty, ReportsListNoResults } from "./reports-list-empty";
import { ReportsListHeader } from "./reports-list-header";
import { ReportsListSkeleton } from "./reports-list-skeleton";
import type { ListReport } from "./types";

const PAGE_SIZE = 20;

const SERVER_SORT_FIELDS = [
	"createdAt",
	"lastUpdatedAt",
	"status",
	"tag",
	"title",
] as const;

type ServerSortField = (typeof SERVER_SORT_FIELDS)[number];

function isServerSortField(id: string): id is ServerSortField {
	return (SERVER_SORT_FIELDS as readonly string[]).includes(id);
}

function buildReportListSorting(
	sortingState: SortingState,
): Array<{ id: ServerSortField; desc: boolean }> | undefined {
	const sort = sortingState[0];
	if (!sort || !isServerSortField(sort.id)) return undefined;
	return [{ id: sort.id, desc: sort.desc }];
}

export const REPORT_STATUSES = [
	"DRAFT",
	"PENDING_APPROVAL",
	"NEEDS_REVISION",
	"ACCEPTED",
	"REJECTED",
] as const satisfies readonly ReportStatus[];

function isReportStatusArray(values: unknown[]): values is ReportStatus[] {
	return values.every(
		(v) =>
			typeof v === "string" && (REPORT_STATUSES as readonly string[]).includes(v),
	);
}

type ReportListFilterRule =
	| { field: "status"; op: "in" | "notIn"; value: ReportStatus[] }
	| { field: "costUnitId"; op: "in" | "notIn"; value: string[] }
	| { field: "createdAt"; op: "between"; value: { start: Date; end: Date } }
	// Amount + type are URL-driven (never columnFilters); appended by the
	// query builder so the server contract sees them.
	| {
			field: "amount";
			op: "between";
			value: { max?: number; min?: number };
	  }
	| { field: "type"; op: "in"; value: Array<"FOOD" | "RECEIPT" | "TRAVEL"> };

type ReportListFilters = {
	logic: "and";
	rules: ReportListFilterRule[];
};

function buildReportListFilters(
	columnFilters: ColumnFiltersState,
): ReportListFilters | undefined {
	const rules: ReportListFilterRule[] = [];

	for (const filter of columnFilters) {
		if (
			filter.id === "status" &&
			isMultiSelectFilter(filter.value) &&
			isReportStatusArray(filter.value.value)
		) {
			rules.push({
				field: "status",
				op: filter.value.operator === "in" ? "in" : "notIn",
				value: filter.value.value,
			});
		}

		if (
			filter.id === "costUnit" &&
			isMultiSelectFilter(filter.value) &&
			filter.value.value.length > 0
		) {
			rules.push({
				field: "costUnitId",
				op: filter.value.operator === "in" ? "in" : "notIn",
				value: filter.value.value,
			});
		}

		if (filter.id === "createdAt" && isDateRangeFilter(filter.value)) {
			rules.push({
				field: "createdAt",
				op: "between",
				value: { end: filter.value.end, start: filter.value.start },
			});
		}
	}

	if (rules.length === 0) return undefined;

	return { logic: "and", rules };
}

function ReportsList({ className, ...props }: React.ComponentProps<"div">) {
	const t = useTranslations("modules.reports.pagination");
	const tDataList = useTranslations("modules.shared.dataList");
	const tDash = useTranslations("modules.dashboard");
	const [page, setPage] = useState<number>(1);
	// Filters live in the URL (nuqs) — the single source of truth. Chips and
	// the table read the derived columnFilters; every change writes back here.
	const [filterUrl, setFilterUrl] = useQueryStates({
		amountMax: parseAsString.withDefault(""),
		amountMin: parseAsString.withDefault(""),
		costUnit: parseAsArrayOf(parseAsString).withDefault([]),
		from: parseAsString.withDefault(""),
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
	};
	const [grouping, setGrouping] = useState<string[]>([]);
	const [sorting, setSorting] = useState<SortingState>([]);
	const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
	const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({});
	const [expanded, setExpanded] = useState<ExpandedState>(true);

	const costUnitsQuery = api.costUnit.list.useQuery({
		pageSize: 200,
	});

	const costUnitOptions = useMemo(
		() =>
			(costUnitsQuery.data?.costUnits ?? []).map((cu) => ({
				label: cu.tag,
				value: cu.id,
				data: cu,
				render: (costUnit: Pick<typeof cu, "id" | "tag" | "title">) => (
					<span className="flex items-center gap-1.5">
						<span>{costUnit.tag}</span>
						<span className="text-muted-foreground">{costUnit.title}</span>
					</span>
				),
			})),
		[costUnitsQuery.data],
	);

	const columns = useMemo(
		() =>
			createColumns({
				costUnits: costUnitOptions,
				owners: [],
			}),
		[costUnitOptions],
	);

	const queryFilters = useMemo(() => {
		const base = buildReportListFilters(columnFilters);

		// Amount + type are URL-driven and server-backed; they never appear in
		// columnFilters because their semantics live outside TanStack's where.
		const amountMin = Number(filterUrl.amountMin);
		const amountMax = Number(filterUrl.amountMax);
		const rules = base?.rules ?? [];
		if (filterUrl.amountMin !== "" || filterUrl.amountMax !== "") {
			rules.push({
				field: "amount",
				op: "between",
				value: {
					max: filterUrl.amountMax === "" ? undefined : amountMax,
					min: filterUrl.amountMin === "" ? undefined : amountMin,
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

	const querySorting = useMemo(() => buildReportListSorting(sorting), [sorting]);

	const reportsQuery = api.report.list.useQuery(
		{
			filters: queryFilters,
			page,
			pageSize: PAGE_SIZE,
			sorting: querySorting,
		},
		{
			placeholderData: (previousData) => previousData,
		},
	);

	const table = useReactTable<ListReport>({
		autoResetExpanded: false,
		autoResetPageIndex: false, // Prevent state update during render/hydration
		enableExpanding: true,
		groupedColumnMode: false,
		manualFiltering: true,
		manualSorting: true,
		data: reportsQuery.data?.reports ?? [],
		columns,
		state: {
			columnFilters,
			grouping,
			expanded,
			sorting,
			rowSelection,
			columnVisibility,
		},
		onColumnFiltersChange: (updater: Updater<ColumnFiltersState>) => {
			const next =
				typeof updater === "function" ? updater(columnFilters) : updater;
			applyColumnFilters(next);
		},
		onExpandedChange: setExpanded,
		onRowSelectionChange: setRowSelection,
		onGroupingChange: setGrouping,
		onSortingChange: (updater: Updater<SortingState>) => {
			const next = typeof updater === "function" ? updater(sorting) : updater;
			setSorting(next);
			setPage(1);
		},
		onColumnVisibilityChange: setColumnVisibility,
		getGroupedRowModel: getGroupedRowModel(),
		getCoreRowModel: getCoreRowModel(),
		getExpandedRowModel: getExpandedRowModel(),
	});

	const rows = table.getRowModel().rows;
	const visibleColumns = table
		.getVisibleLeafColumns()
		.filter((column) => column.id !== "spacer");
	const headClass =
		"font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground";

	return (
		<div className={cn("", className)} data-slot="reports-list" {...props}>
			<div className="container flex max-w-none flex-wrap items-end justify-between gap-3 pt-6">
				<div>
					<h1 className="font-medium text-2xl text-foreground">Reports</h1>
					{reportsQuery.data ? (
						<p className="mt-2 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
							<bdi dir="ltr">{reportsQuery.data.pagination.totalCount}</bdi> reports
						</p>
					) : null}
				</div>
				<CreateReport>
					<SheetTrigger
						render={
							<Button>
								<PlusIcon /> {tDash("header.newReport")}
							</Button>
						}
					/>
				</CreateReport>
			</div>
			<ReportsListHeader
				chipCostUnitOptions={costUnitOptions.map((option) => ({
					label: option.label,
					value: option.value,
				}))}
				chipTypeOptions={[
					{ label: "RECEIPT", value: "RECEIPT" },
					{ label: "TRAVEL", value: "TRAVEL" },
					{ label: "FOOD", value: "FOOD" },
				]}
				chipValues={{
					amountMax: filterUrl.amountMax,
					amountMin: filterUrl.amountMin,
					costUnit: filterUrl.costUnit,
					from: filterUrl.from,
					status: filterUrl.status,
					to: filterUrl.to,
					type: filterUrl.type,
				}}
				onChipPatch={(patch) => {
					setFilterUrl(patch);
					setPage(1);
				}}
				table={table}
			/>

			<div
				className="transition-opacity data-[fetching=true]:opacity-50"
				data-fetching={reportsQuery.isFetching}
			>
				{reportsQuery.isPending && <ReportsListSkeleton />}

				{!reportsQuery.isPending &&
					reportsQuery.data?.reports.length === 0 &&
					columnFilters.length === 0 && <ReportsListEmpty className="mt-32" />}
				{!reportsQuery.isPending &&
					rows.length === 0 &&
					columnFilters.length > 0 && (
						<ReportsListNoResults
							className="mt-32"
							onClearFilters={() => applyColumnFilters([])}
						/>
					)}

				{!reportsQuery.isPending && rows.length > 0 && (
					<div className="container hidden max-w-none overflow-x-auto px-0 sm:block">
						<Table aria-label="Reports">
							<TableHeader>
								<TableRow>
									{visibleColumns.map((column) => {
										const meta = column.columnDef.meta;
										const canSort = column.getCanSort();
										const sorted = column.getIsSorted();
										return (
											<TableHead
												aria-sort={
													canSort
														? sorted === "asc"
															? "ascending"
															: sorted === "desc"
																? "descending"
																: "none"
														: undefined
												}
												className={cn(
													headClass,
													meta?.hideOnMobile && "hidden sm:table-cell",
													column.id === "amount" && "text-end",
												)}
												key={column.id}
											>
												{canSort ? (
													<button
														className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] rtl:flex-row-reverse"
														onClick={column.getToggleSortingHandler()}
														type="button"
													>
														{meta?.label}
														{sorted === "asc" ? (
															<ChevronUpIcon className="size-3.5" />
														) : sorted === "desc" ? (
															<ChevronDownIcon className="size-3.5" />
														) : (
															<ArrowUpDownIcon className="size-3.5 opacity-60" />
														)}
													</button>
												) : (
													(meta?.label ?? "")
												)}
											</TableHead>
										);
									})}
								</TableRow>
							</TableHeader>
							<TableBody>
								{rows.map((row) => {
									if (row.getIsGrouped()) {
										const groupedBy = row.groupingColumnId;
										const gMeta = groupedBy
											? table.getColumn(groupedBy)?.columnDef.meta
											: undefined;
										const option = gMeta?.options?.find(
											(o) => o.value === row.getValue(groupedBy as string),
										);
										const OptionIcon = option?.icon;
										return (
											<TableRow className="bg-muted hover:bg-muted" key={row.id}>
												<TableCell colSpan={visibleColumns.length}>
													<div className="flex items-center gap-2 font-medium text-sm">
														{row.getCanExpand() && (
															<span className="flex size-6 items-center justify-center">
																<ListGroupToggle
																	className="size-6"
																	data-expanded={row.getIsExpanded()}
																	onClick={row.getToggleExpandedHandler()}
																/>
															</span>
														)}
														{OptionIcon && <OptionIcon className="size-4" />}
														<span>
															{option?.label ??
																String(
																	row.getValue(groupedBy as string) ?? tDataList("unknown"),
																)}
														</span>
													</div>
												</TableCell>
											</TableRow>
										);
									}
									return (
										<TableRow
											key={row.id}
											{...(row.getIsSelected() ? { "data-selected": true } : {})}
										>
											{row
												.getVisibleCells()
												.filter((cell) => cell.column.id !== "spacer")
												.map((cell) => (
													<TableCell
														className={cn(
															cell.column.columnDef.meta?.hideOnMobile &&
																"hidden sm:table-cell",
															cell.column.id === "title" && "relative",
															cell.column.id === "amount" && "text-end",
														)}
														key={cell.id}
													>
														{flexRender(cell.column.columnDef.cell, cell.getContext())}
													</TableCell>
												))}
										</TableRow>
									);
								})}
							</TableBody>
						</Table>
					</div>
				)}
				{/* Mobile card list (<640px) — Prompt #4 addendum */}
				{!reportsQuery.isPending && rows.length > 0 ? (
					<ul className="container max-w-none space-y-3 px-0 sm:hidden">
						{rows.map((row) => {
							if (row.getIsGrouped()) {
								const groupedBy = row.groupingColumnId;
								const gMeta = groupedBy
									? table.getColumn(groupedBy)?.columnDef.meta
									: undefined;
								const option = gMeta?.options?.find(
									(o) => o.value === row.getValue(groupedBy as string),
								);
								return (
									<li
										className="rounded-sm bg-muted px-3 py-2 font-mono text-[11px] uppercase tracking-[0.08em]"
										key={row.id}
									>
										{option?.label ?? String(row.getValue(groupedBy as string) ?? "")}
									</li>
								);
							}
							const report = row.original;
							return (
								<li
									className="rounded-2xl border border-border bg-card p-4"
									key={row.id}
								>
									<div className="flex items-start justify-between gap-3">
										<Link
											className="font-medium text-foreground text-sm"
											href={ROUTES.USER_REPORT_DETAILS(report.id)}
										>
											{report.title}
										</Link>
										<StatusBadge
											label={reportStatusLabel(report.status)}
											size="sm"
											state={report.status}
										/>
									</div>
									<div className="mt-2 flex items-baseline justify-between gap-3 font-mono text-muted-foreground text-xs">
										<span>
											<bdi dir="ltr">{format(report.createdAt, "dd.MM.yyyy")}</bdi>
											{" · "}
											<span dir="ltr">{report.costUnit.tag}</span>
										</span>
										<bdi
											className="font-mono text-foreground text-sm tabular-nums"
											dir="ltr"
										>
											<CurrencyAmount amount={report.sum} />
										</bdi>
									</div>
								</li>
							);
						})}
					</ul>
				) : null}
			</div>

			{reportsQuery.data && reportsQuery.data.pagination.pageCount > 1 && (
				<div className="container sticky bottom-0 flex max-w-none items-center justify-end gap-2 bg-background py-4 sm:static">
					<span
						aria-live="polite"
						className="font-mono text-muted-foreground text-xs tabular-nums"
						role="status"
					>
						<bdi dir="ltr">
							{t("indicator", {
								page,
								pageCount: reportsQuery.data.pagination.pageCount,
							})}
						</bdi>
					</span>
					<Button
						aria-label={t("previousPage")}
						disabled={page <= 1}
						onClick={() => setPage((p) => p - 1)}
						size="icon-sm"
						variant="outline"
					>
						<ChevronLeftIcon className="rtl:-scale-x-100" />
					</Button>
					<Button
						aria-label={t("nextPage")}
						disabled={page >= reportsQuery.data.pagination.pageCount}
						onClick={() => setPage((p) => p + 1)}
						size="icon-sm"
						variant="outline"
					>
						<ChevronRightIcon className="rtl:-scale-x-100" />
					</Button>
				</div>
			)}
		</div>
	);
}

export { ReportsList };
