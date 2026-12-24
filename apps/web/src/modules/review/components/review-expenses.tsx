"use client";

import { createAppTranslator } from "@reimbursex/i18n";
import { Badge, Button, Skeleton } from "@reimbursex/ui";
import { format, isSameDay } from "date-fns";
import { DownloadIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import type React from "react";
import { CurrencyAmount } from "@/components/currency-amount";
import { expenseTypeLabel, useExpenseTypeLabel } from "@/lib/i18n-labels";
import { cn } from "@/lib/utils";
import type { ReviewExpense, ReviewLoadState } from "./review-types";

const CSV_MIME_TYPE = "text/csv;charset=utf-8";

function escapeCsvValue(value: string | number): string {
	const stringValue = String(value);
	const requiresEscaping = /[";\n\r]/.test(stringValue);

	if (!requiresEscaping) {
		return stringValue;
	}

	return `"${stringValue.replaceAll('"', '""')}"`;
}

function formatExpenseDetails(
	t: ReturnType<typeof createAppTranslator<"modules.review.expenses.csv">>,
	expense: ReviewExpense,
): string {
	if (expense.travelDetail) {
		return t("travelDetails", {
			from: expense.travelDetail.from,
			to: expense.travelDetail.to,
			distance: expense.travelDetail.distance.toFixed(2),
		});
	}
	if (expense.foodDetail) {
		return t("foodDetails", { days: expense.foodDetail.days });
	}
	return "";
}

function buildExpensesCsv(expenses: ReviewExpense[]): string {
	const t = createAppTranslator({ namespace: "modules.review.expenses.csv" });
	const headers = [
		t("title"),
		t("startDate"),
		t("endDate"),
		t("amount"),
		t("description"),
		t("meta"),
	];
	const rows = expenses.map((expense) => [
		expenseTypeLabel(expense.type),
		format(expense.startDate, "yyyy-MM-dd"),
		format(expense.endDate, "yyyy-MM-dd"),
		expense.amount.toFixed(2),
		expense.description ?? "",
		formatExpenseDetails(t, expense),
	]);

	return [headers, ...rows]
		.map((row) => row.map(escapeCsvValue).join(";"))
		.join("\n");
}

function downloadCsvFile(csvContent: string, filename: string): void {
	const blob = new Blob([csvContent], { type: CSV_MIME_TYPE });
	const objectUrl = URL.createObjectURL(blob);
	const link = document.createElement("a");

	link.href = objectUrl;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	URL.revokeObjectURL(objectUrl);
}

function ReviewExpenses({
	className,
	errorMessage,
	expenses,
	loading,
	totalAmount,
	...props
}: React.ComponentProps<"section"> & {
	expenses?: ReviewExpense[];
	totalAmount?: number;
} & ReviewLoadState) {
	const t = useTranslations("modules.review.expenses");

	if (loading) {
		return (
			<section className={cn("space-y-4", className)} {...props}>
				<ExpensesHeader expenses={[]} loading />
				<Skeleton className="min-h-32 w-full" />
			</section>
		);
	}

	if (errorMessage || !expenses || totalAmount === undefined) {
		return (
			<section className={cn("space-y-4", className)} {...props}>
				<ExpensesHeader expenses={[]} />
				<div className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-md border border-dashed px-6 py-10">
					<p className="text-center font-medium text-destructive text-sm">
						{t("loadErrorTitle")}
					</p>
					<p className="text-center text-xs">{errorMessage ?? t("unknownError")}</p>
				</div>
			</section>
		);
	}

	if (expenses.length === 0) {
		return (
			<section className={cn("space-y-4", className)} {...props}>
				<ExpensesHeader expenses={expenses} />
				<div className="flex min-h-24 flex-col items-center justify-center gap-1 rounded-md border border-dashed px-6 py-10">
					<p className="text-center font-medium text-sm">{t("emptyTitle")}</p>
					<p className="text-center text-muted-foreground text-xs">
						{t("emptyDescription")}
					</p>
				</div>
			</section>
		);
	}

	return (
		<section className={cn("space-y-4", className)} {...props}>
			<ExpensesHeader expenses={expenses} />
			<ExpensesTable expenses={expenses} totalAmount={totalAmount} />
		</section>
	);
}

function ExpensesTable({
	className,
	expenses,
	totalAmount,
	...props
}: React.ComponentProps<"table"> & {
	expenses: ReviewExpense[];
	totalAmount: number;
}) {
	const t = useTranslations("modules.report.expenses.table");
	const tCommon = useTranslations("common");
	const headClass =
		"font-mono text-[10px] uppercase tracking-[0.08em] text-muted-foreground";

	return (
		<div className="overflow-x-auto">
			<table
				aria-label={tCommon("table.expenses")}
				className={cn("w-full min-w-[540px]", className)}
				data-slot="component"
				{...props}
			>
				<thead className="border-t-2 border-t-primary bg-surface-2">
					<tr>
						<th className={cn(headClass, "py-3 text-start")} scope="col">
							{t("description")}
						</th>
						<th className={cn(headClass, "py-3 text-start")} scope="col">
							{t("type")}
						</th>
						<th className={cn(headClass, "py-3 text-start")} scope="col">
							{t("date")}
						</th>
						<th className={cn(headClass, "py-3 text-end")} scope="col">
							{t("amount")}
						</th>
					</tr>
				</thead>
				<tbody>
					{expenses.map((expense) => (
						<ExpenseRow expense={expense} key={expense.id} />
					))}
					<tr className="border-t bg-muted">
						<td
							className="py-3 text-end font-mono text-muted-foreground text-sm"
							colSpan={3}
						>
							{t("sum")}
						</td>
						<td className="border-t py-3 text-end font-mono text-sm tabular-nums">
							<bdi dir="ltr">
								<CurrencyAmount amount={totalAmount} />
							</bdi>
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	);
}

function ExpenseRow({
	className,
	expense,
	...props
}: React.ComponentProps<"tr"> & {
	expense: ReviewExpense;
}) {
	const expenseTypeLabelText = useExpenseTypeLabel(expense.type);

	return (
		<tr
			className={cn(
				"border-border border-b transition-colors hover:bg-surface-hover",
				className,
			)}
			data-slot="component"
			{...props}
		>
			<td className="py-3 text-foreground text-sm">
				{expense.description ?? "—"}
			</td>
			<td className="py-3">
				<Badge className="font-mono" variant="outline">
					{expenseTypeLabelText}
				</Badge>
			</td>
			<td className="py-3 font-mono text-muted-foreground text-xs tabular-nums">
				<bdi dir="ltr">
					{isSameDay(expense.endDate, expense.startDate) ? (
						format(expense.endDate, "dd.MM.yyyy")
					) : (
						<>
							{format(expense.startDate, "dd.MM.")} -{" "}
							{format(expense.endDate, "dd.MM.yyyy")}
						</>
					)}
				</bdi>
			</td>
			<td className="py-3 text-end font-mono text-sm tabular-nums">
				<bdi dir="ltr">
					<CurrencyAmount amount={expense.amount} />
				</bdi>
			</td>
		</tr>
	);
}

function ExpensesHeader({
	className,
	expenses,
	loading,
	...props
}: React.ComponentProps<"div"> & {
	expenses: ReviewExpense[];
	loading?: boolean;
}) {
	const t = useTranslations("modules.review.expenses");

	return (
		<div
			className={cn("flex items-center justify-start gap-2", className)}
			data-slot="expenses-header"
			{...props}
		>
			<p className="font-medium text-foreground">{t("title")}</p>
			{loading ? (
				<Skeleton className="h-5 w-7 rounded-full" />
			) : (
				<Badge variant={"secondary"}>{expenses.length}</Badge>
			)}
			<ExportButton
				className={"ms-auto translate-x-2.5"}
				disabled={loading}
				expenses={expenses}
			/>
		</div>
	);
}

function ExportButton({
	className,
	disabled,
	expenses,
	onClick,
	...props
}: React.ComponentProps<typeof Button> & {
	expenses: ReviewExpense[];
}) {
	const t = useTranslations("modules.review.expenses");
	const handleExport: NonNullable<
		React.ComponentProps<typeof Button>["onClick"]
	> = (event) => {
		onClick?.(event);

		if (event.defaultPrevented || expenses.length === 0) {
			return;
		}

		const csvContent = buildExpensesCsv(expenses);
		const filename = `expenses-${format(new Date(), "yyyy-MM-dd-HHmmss")}.csv`;
		downloadCsvFile(csvContent, filename);
	};

	return (
		<Button
			className={cn("text-muted-foreground hover:text-foreground", className)}
			data-slot="attachments-download-all"
			disabled={disabled || expenses.length === 0}
			onClick={handleExport}
			variant={"ghost"}
			{...props}
		>
			{t("exportAction")}
			<DownloadIcon />
		</Button>
	);
}

export { ReviewExpenses };
