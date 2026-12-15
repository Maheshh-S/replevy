import type { ReportStatus } from "@reimbursex/db";
import { reportStatusKeys } from "@reimbursex/i18n";
import { Button } from "@reimbursex/ui";
import type { Table } from "@tanstack/react-table";
import { format } from "date-fns";
import { Settings2Icon } from "lucide-react";
import { useTranslations } from "next-intl";
import { DisplayOptions } from "@/components/data/display-options";
import type { MultiSelectFilterValue } from "@/components/data/filter-types";
import { AppFilterChips } from "@/components/filters/app-filter-chips";
import { cn } from "@/lib/utils";
import { REPORT_STATUSES } from "./reports-list";
import type { ListReport } from "./types";

function ReportsListHeader({
	chipCostUnitOptions,
	chipTypeOptions,
	chipValues,
	onChipPatch,
	className,
	table,
	...props
}: React.ComponentProps<"div"> & {
	table: Table<ListReport>;
	chipValues: {
		amountMax?: string;
		amountMin?: string;
		status: string[];
		costUnit: string[];
		type: string[];
		owner?: string | null;
		from: string;
		to: string;
	};
	chipCostUnitOptions: Array<{ label: string; value: string }>;
	chipTypeOptions: Array<{ label: string; value: string }>;
	onChipPatch: (patch: {
		status?: string[];
		costUnit?: string[];
		owner?: string | null;
		from?: string;
		to?: string;
	}) => void;
}) {
	const formatDateRange = (from: string, to: string) =>
		`${format(new Date(from), "dd.MM.yyyy")} – ${format(new Date(to), "dd.MM.yyyy")}`;
	const tStatus = useTranslations("enums.reportStatus");
	const statusOptions = REPORT_STATUSES.map((status) => ({
		label: tStatus(reportStatusKeys[status]),
		value: status,
	}));

	return (
		<div
			className={cn("space-y-3 py-3", className)}
			data-slot="reports-list-header"
			{...props}
		>
			<div className="container flex max-w-none items-center justify-between">
				<ReportsListQuickActions table={table} />
				<div className="flex items-center justify-center gap-2">
					<DisplayOptions display={table} size={"icon-sm"} variant={"outline"}>
						<Settings2Icon />
					</DisplayOptions>
				</div>
			</div>
			<AppFilterChips
				className="container max-w-none"
				costUnitOptions={chipCostUnitOptions}
				formatDateRange={formatDateRange}
				onPatch={onChipPatch}
				statusOptions={statusOptions}
				typeOptions={chipTypeOptions}
				values={chipValues}
			/>
		</div>
	);
}

function ReportsListQuickActions({
	className,
	table,
	...props
}: React.ComponentProps<"div"> & {
	table: Table<ListReport>;
}) {
	const t = useTranslations("modules.reports.quickActions");

	return (
		<div
			className={cn("flex items-center justify-center gap-2", className)}
			data-slot="component"
			{...props}
		>
			<Button
				onClick={() => {
					const column = table.getColumn("status");
					column?.setFilterValue(undefined);
				}}
				size={"sm"}
				variant={"outline"}
			>
				{t("all")}
			</Button>{" "}
			<Button
				onClick={() => {
					const column = table.getColumn("status");

					const filter: MultiSelectFilterValue<ReportStatus> = {
						filterType: "multiselect",
						operator: "in",
						value: ["DRAFT"],
					};

					column?.setFilterValue(filter);
				}}
				size={"sm"}
				variant={"outline"}
			>
				{t("draft")}
			</Button>
			<Button
				onClick={() => {
					const column = table.getColumn("status");

					const filter: MultiSelectFilterValue<ReportStatus> = {
						filterType: "multiselect",
						operator: "in",
						value: ["REJECTED", "ACCEPTED"],
					};

					column?.setFilterValue(filter);
				}}
				size={"sm"}
				variant={"outline"}
			>
				{t("completed")}
			</Button>
		</div>
	);
}

export { ReportsListHeader };
