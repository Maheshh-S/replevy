"use client";

import type { CostUnit, User } from "@reimbursex/db";
import {
	Avatar,
	AvatarFallback,
	AvatarImage,
	Checkbox,
	StatusBadge,
} from "@reimbursex/ui";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import {
	ALargeSmallIcon,
	ArrowUpDownIcon,
	CalendarPlusIcon,
	CalendarSyncIcon,
	ChevronDownIcon,
	ChevronUpIcon,
	CircleDollarSignIcon,
	HashIcon,
	LoaderIcon,
	TagIcon,
	UserCircleIcon,
} from "lucide-react";
import Link from "next/link";
import type { useTranslations } from "next-intl";
import { CurrencyAmount } from "@/components/currency-amount";
import type { FilterOption } from "@/components/data/filter-types";
import { COST_UNIT_COLORS } from "@/lib/colors/cost-units";
import { reportStatusLabel } from "@/lib/i18n-labels";
import { StatusIcons } from "@/lib/icons";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { AdminReport } from "./types";

export type CostUnitOption = FilterOption<
	Pick<CostUnit, "id" | "tag" | "title">
>;

export type OwnerOption = FilterOption<
	Pick<User, "id" | "name" | "email" | "image">
>;

/**
 * Translator for the `modules.admin.columns` namespace. Taken as a parameter
 * (instead of building one at module scope) so the caller supplies it from
 * `useTranslations`, which keeps the message keys typed.
 */
type ColumnsTranslator = ReturnType<
	typeof useTranslations<"modules.admin.columns">
>;

/** v2b mono eyebrow header with sort affordance (aria-sort lives on the th). */
function MonoColumnHeader({
	column,
	title,
}: {
	column: {
		getCanSort: () => boolean;
		getIsSorted: () => false | "asc" | "desc";
		getToggleSortingHandler: () => (() => void) | undefined;
	};
	title: string;
}) {
	const sorted = column.getIsSorted();
	if (!column.getCanSort()) {
		return (
			<span className="font-mono text-[10px] uppercase tracking-[0.08em]">
				{title}
			</span>
		);
	}
	return (
		<button
			className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] rtl:flex-row-reverse"
			onClick={column.getToggleSortingHandler()}
			type="button"
		>
			{title}
			{sorted === "asc" ? (
				<ChevronUpIcon className="size-3.5" />
			) : sorted === "desc" ? (
				<ChevronDownIcon className="size-3.5" />
			) : column.getCanSort() ? (
				<ArrowUpDownIcon className="size-3.5 opacity-60" />
			) : null}
		</button>
	);
}

type CreateAdminReportsColumnsOptions = {
	t: ColumnsTranslator;
	costUnitOptions: CostUnitOption[];
	ownerOptions: OwnerOption[];
};

function createAdminReportsColumns({
	t,
	costUnitOptions,
	ownerOptions,
}: CreateAdminReportsColumnsOptions): ColumnDef<AdminReport>[] {
	/** Renders a timestamp using the locale-specific date/time pattern. */
	const formatDateTime = (value: Date): string =>
		t("dateTime", {
			date: format(value, "dd.MM.yyyy"),
			time: format(value, "HH:mm"),
		});

	return [
		// Selection (bulk actions) — hidden below 640px (10c lock)
		{
			id: "select",
			enableSorting: false,
			enableHiding: false,
			enableGrouping: false,
			enableColumnFilter: false,
			header: ({ table }) => (
				<span className="flex min-h-11 min-w-11 items-center justify-center">
					<Checkbox
						aria-label="Select all visible reports"
						checked={table.getIsAllPageRowsSelected()}
						onCheckedChange={(value) =>
							table.toggleAllPageRowsSelected(Boolean(value))
						}
					/>
				</span>
			),
			cell: ({ row }) => (
				<label
					className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center"
					htmlFor={`admin-select-${row.original.id}`}
				>
					<Checkbox
						aria-label={`Select report #${row.original.tag}`}
						checked={row.getIsSelected()}
						id={`admin-select-${row.original.id}`}
						onCheckedChange={row.getToggleSelectedHandler()}
					/>
				</label>
			),
			meta: {
				hideOnMobile: true,
			},
		},
		// Tag
		{
			id: "tag",
			accessorKey: "tag",
			enableGrouping: false,
			enableColumnFilter: true,
			enableSorting: true,
			enableHiding: true,
			cell: ({ row }) => (
				<bdi className="font-mono tabular-nums" dir="ltr">
					#{row.original.tag}
				</bdi>
			),
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("tag.label")} />
			),
			meta: {
				label: t("tag.label"),
				icon: HashIcon,
				placeholder: t("tag.placeholder"),
				filterType: "none",
			},
		},
		// Title
		{
			id: "title",
			accessorKey: "title",
			enableGrouping: false,
			enableColumnFilter: true,
			enableSorting: true,
			enableHiding: false,
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("title.label")} />
			),
			cell: ({ row }) => (
				<Link
					className="font-medium text-base-800 underline-offset-4 hover:underline"
					href={ROUTES.ADMIN_REVIEW_REPORT(row.original.id)}
				>
					{row.original.title}
				</Link>
			),
			meta: {
				label: t("title.label"),
				icon: ALargeSmallIcon,
				placeholder: t("title.placeholder"),
				filterType: "text",
			},
		},
		// Cost Unit
		{
			id: "costUnit",
			accessorFn: (row) => row.costUnit.tag,
			enableGrouping: false,
			enableColumnFilter: true,
			enableSorting: true,
			enableHiding: true,
			cell: ({ row }) => {
				const colors = COST_UNIT_COLORS[row.original.costUnit.color];

				return (
					<span className="flex items-center justify-start gap-2">
						<span
							className="block size-2 rounded-xs"
							style={{
								backgroundColor: colors.fill,
							}}
						/>
						<span className="font-mono">{row.original.costUnit.tag}</span> •{" "}
						{row.original.costUnit.title}
					</span>
				);
			},
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("costUnit.label")} />
			),
			meta: {
				label: t("costUnit.label"),
				icon: TagIcon,
				options: costUnitOptions,
				placeholder: t("costUnit.placeholder"),
				filterType: "multiselect",
				hideOnMobile: true,
				searchable: true,
			},
		},
		// Status
		{
			id: "status",
			accessorKey: "status",
			enableGrouping: false,
			enableColumnFilter: true,
			enableSorting: true,
			enableHiding: true,
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("status.label")} />
			),
			cell: ({ row }) => (
				<StatusBadge
					label={reportStatusLabel(row.original.status)}
					size="sm"
					state={row.original.status}
				/>
			),
			meta: {
				label: t("status.label"),
				icon: LoaderIcon,
				options: (
					[
						"PENDING_APPROVAL",
						"NEEDS_REVISION",
						"ACCEPTED",
						"REJECTED",
						"PAID",
					] as const
				).map((status) => ({
					label: reportStatusLabel(status),
					value: status,
					icon: StatusIcons[status],
				})),
				placeholder: t("status.placeholder"),
				filterType: "multiselect",
			},
		},
		{
			id: "owner",
			accessorFn: (row) => row.owner.email,
			enableGrouping: false,
			enableColumnFilter: true,
			enableSorting: true,
			enableHiding: true,
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("owner.label")} />
			),
			cell: ({ row }) => {
				return (
					<span className="flex items-center justify-start gap-2">
						<Avatar className={cn("size-4")}>
							<AvatarImage src={row.original.owner.image ?? undefined} />
							<AvatarFallback>{row.original.owner.name.charAt(0)}</AvatarFallback>
						</Avatar>

						<p>{row.original.owner.name}</p>
					</span>
				);
			},
			meta: {
				label: t("owner.label"),
				icon: UserCircleIcon,
				options: ownerOptions,
				placeholder: t("owner.placeholder"),
				filterType: "select",
				searchable: true,
			},
		},
		{
			id: "createdAt",
			accessorKey: "createdAt",
			enableGrouping: false,
			enableColumnFilter: true,
			enableSorting: true,
			enableHiding: true,
			cell: ({ row }) => {
				// P0 hydration fix: date-fns formats in the *local* timezone, so the
				// server (UTC) and the client (user TZ) could render different text
				// for the same instant and crash hydration (React #418). The text is
				// wrapped in <time suppressHydrationWarning> as the interim; the
				// server-format-in-UTC + user-TZ display conversation is a follow-up.
				return (
					<time
						className="font-mono text-xs tabular-nums"
						dateTime={row.original.createdAt.toISOString()}
						suppressHydrationWarning
					>
						<bdi dir="ltr">{formatDateTime(row.original.createdAt)}</bdi>
					</time>
				);
			},
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("createdAt.label")} />
			),
			meta: {
				label: t("createdAt.label"),
				icon: CalendarPlusIcon,
				placeholder: t("createdAt.placeholder"),
				filterType: "date-past",
			},
		},
		{
			id: "lastUpdatedAt",
			accessorKey: "lastUpdatedAt",
			enableGrouping: false,
			enableColumnFilter: false,
			enableSorting: true,
			enableHiding: true,
			cell: ({ row }) => {
				return (
					<time
						className="font-mono text-xs tabular-nums"
						dateTime={row.original.lastUpdatedAt.toISOString()}
						suppressHydrationWarning
					>
						<bdi dir="ltr">{formatDateTime(row.original.lastUpdatedAt)}</bdi>
					</time>
				);
			},
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("lastUpdatedAt.label")} />
			),
			meta: {
				label: t("lastUpdatedAt.label"),
				icon: CalendarSyncIcon,
				placeholder: t("lastUpdatedAt.placeholder"),
				filterType: "none",
				hideOnMobile: true,
			},
		},
		// Amount
		{
			id: "amount",
			accessorFn: (row) => row.sum,
			enableSorting: false,
			enableGrouping: false,
			enableColumnFilter: false,
			enableHiding: true,
			header: ({ column }) => (
				<MonoColumnHeader column={column} title={t("amount.label")} />
			),
			cell: ({ row }) => (
				<bdi className="font-mono tabular-nums" dir="ltr">
					<CurrencyAmount amount={row.original.sum} />
				</bdi>
			),
			meta: {
				label: t("amount.label"),
				icon: CircleDollarSignIcon,
				placeholder: t("amount.label"),
				filterType: "none",
			},
		},
	];
}

export { createAdminReportsColumns };
