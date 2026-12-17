"use client";

import {
	AlertDialog as AlertDialogPrimitive,
	Dialog as DialogPrimitive,
} from "@base-ui/react";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	Badge,
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
	Skeleton,
} from "@reimbursex/ui";
import { useQueries } from "@tanstack/react-query";
import { formatDate, isSameDay } from "date-fns";
import {
	MoreHorizontalIcon,
	PencilIcon,
	PlusIcon,
	ReceiptIcon,
	TrashIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import { toast } from "sonner";
import { CurrencyAmount } from "@/components/currency-amount";
import { expenseTypeKeys } from "@/lib/i18n-labels";
import { cn } from "@/lib/utils";
import { api } from "@/trpc/react";
import { CreateExpense } from "./create-expense";
import { ReportUpdateExpense } from "./report-update-expense";

function ReportExpenses({
	className,
	reportId,
	...props
}: React.ComponentProps<"section"> & {
	reportId: string;
}) {
	const t = useTranslations("enums.expenseType");
	const tCommon = useTranslations("common");
	const tExpenses = useTranslations("modules.report.expenses");
	const utils = api.useUtils();

	const [expensesQuery, financialQuery] = useQueries({
		queries: [
			utils.expense.list.queryOptions({ reportId }),
			utils.report.financialSummary.queryOptions({ id: reportId }),
		],
	});

	if (expensesQuery.isPending || financialQuery.isPending) {
		return (
			<ReportExpensesLoading
				className={className}
				reportId={reportId}
				{...props}
			/>
		);
	}

	if (expensesQuery.error || financialQuery.error) {
		return null;
	}

	const { data: expenses } = expensesQuery;
	const { data: financialData } = financialQuery;

	if (!expenses || expenses.length === 0) {
		return (
			<ReportExpensesEmpty className={className} reportId={reportId} {...props} />
		);
	}

	return (
		<section className={cn("", className)} data-slot="report-expenses" {...props}>
			<ReportExpensesHeader reportId={reportId} />

			<div className="mt-6 hidden sm:block">
				<table aria-label={tCommon("table.expenses")} className="w-full">
					<thead className="border-t-2 border-t-primary bg-surface-2">
						<tr>
							<th
								className="border-border border-b px-2 py-2 pl-0 text-start font-mono text-[10px] text-muted-foreground uppercase tracking-[0.08em]"
								scope="col"
							>
								{tExpenses("table.type")}
							</th>
							<th
								className="border-border border-b px-2 py-2 text-start font-mono text-[10px] text-muted-foreground uppercase tracking-[0.08em]"
								scope="col"
							>
								{tExpenses("table.description")}
							</th>
							<th
								className="border-border border-b px-2 py-2 text-start font-mono text-[10px] text-muted-foreground uppercase tracking-[0.08em]"
								scope="col"
							>
								{tExpenses("table.date")}
							</th>
							<th
								className="border-border border-b px-2 py-2 text-end font-mono text-[10px] text-muted-foreground uppercase tracking-[0.08em]"
								scope="col"
							>
								{tExpenses("table.amount")}
							</th>
							<th className="w-8 border-border border-b" scope="col" />
						</tr>
					</thead>
					<tbody>
						{expenses.map((expense) => (
							<tr
								className="border-border border-b transition-colors hover:bg-surface-hover"
								key={expense.id}
							>
								<td className="px-3 py-2.5 pl-0 text-start">
									<Badge className="font-mono" variant="outline">
										{t(expenseTypeKeys[expense.type])}
									</Badge>
								</td>
								<td className="px-3 py-2.5 text-start text-foreground text-sm">
									{expense.description}
								</td>
								<td className="px-3 py-2.5 text-start font-mono text-muted-foreground text-xs tabular-nums">
									<bdi dir="ltr">
										{isSameDay(expense.startDate, expense.endDate) ? (
											formatDate(expense.startDate, "dd.MM.yyyy")
										) : (
											<>
												{formatDate(expense.startDate, "dd.MM.yyyy")} –{" "}
												{formatDate(expense.endDate, "dd.MM.yyyy")}
											</>
										)}
									</bdi>
								</td>
								<td className="whitespace-nowrap px-3 py-2.5 text-end font-mono text-sm tabular-nums">
									<bdi dir="ltr">
										<CurrencyAmount amount={expense.amount} />
									</bdi>
								</td>
								<td className="pl-2">
									<ExpenseActionMenu
										expenseId={expense.id}
										reportId={reportId}
										size={"icon-sm"}
										variant={"ghost"}
									>
										<MoreHorizontalIcon />
									</ExpenseActionMenu>
								</td>
							</tr>
						))}
						<tr>
							<td></td>
							<td></td>
							<td className="px-2 py-2.5 text-end font-medium text-foreground text-sm">
								{tExpenses("table.sum")}
							</td>
							<td className="px-2 py-2.5 text-end font-medium font-mono text-foreground text-sm tabular-nums">
								<bdi dir="ltr">
									<CurrencyAmount amount={financialData.totalAmount} />
								</bdi>
							</td>
						</tr>
					</tbody>
				</table>
			</div>

			{/* Mobile card list (<640px) */}
			<ul className="mt-6 space-y-3 sm:hidden">
				{expenses.map((expense) => (
					<li
						className="rounded-2xl border border-border bg-card p-4"
						key={expense.id}
					>
						<div className="flex items-start justify-between gap-3">
							<p className="font-medium text-foreground text-sm">
								{expense.description}
							</p>
							<ExpenseActionMenu
								expenseId={expense.id}
								reportId={reportId}
								size={"icon-sm"}
								variant={"ghost"}
							>
								<MoreHorizontalIcon />
							</ExpenseActionMenu>
						</div>
						<div className="mt-2 flex items-baseline justify-between gap-3 font-mono text-muted-foreground text-xs">
							<span>
								{t(expenseTypeKeys[expense.type])} ·{" "}
								<bdi dir="ltr">
									{isSameDay(expense.startDate, expense.endDate)
										? formatDate(expense.startDate, "dd.MM.yyyy")
										: `${formatDate(expense.startDate, "dd.MM.yyyy")} – ${formatDate(expense.endDate, "dd.MM.yyyy")}`}
								</bdi>
							</span>
							<bdi
								className="font-mono text-foreground text-sm tabular-nums"
								dir="ltr"
							>
								<CurrencyAmount amount={expense.amount} />
							</bdi>
						</div>
					</li>
				))}
			</ul>
			<div className="mt-4 flex items-baseline justify-between sm:hidden">
				<span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
					{tExpenses("table.sum")}
				</span>
				<bdi className="font-medium font-mono tabular-nums" dir="ltr">
					<CurrencyAmount amount={financialData.totalAmount} />
				</bdi>
			</div>
		</section>
	);
}

function ReportExpensesHeader({
	className,
	disabled,
	reportId,
	...props
}: React.ComponentProps<"div"> & {
	disabled?: boolean;
	reportId: string;
}) {
	const t = useTranslations("modules.report.expenses");

	return (
		<div
			className={cn(
				"flex flex-wrap items-center justify-between gap-4",
				className,
			)}
			data-slot="report-expenses-header"
			{...props}
		>
			<h3 className="font-medium text-foreground text-lg">{t("header")}</h3>
			<CreateExpense
				disabled={disabled}
				reportId={reportId}
				size={"xs"}
				variant={"outline"}
			>
				<PlusIcon />
				{t("add")}
			</CreateExpense>
		</div>
	);
}

function ReportExpensesLoading({
	className,
	reportId,
	...props
}: React.ComponentProps<"section"> & {
	reportId: string;
}) {
	return (
		<section
			className={cn("", className)}
			data-slot="report-expenses-loading"
			{...props}
		>
			<ReportExpensesHeader disabled reportId={reportId} />
			<div className="mt-6 w-full space-y-4">
				<Skeleton className="h-12 w-full" />
				<Skeleton className="h-12 w-full" />
				<Skeleton className="h-12 w-full" />
			</div>
		</section>
	);
}

function ReportExpensesEmpty({
	className,
	reportId,
	...props
}: React.ComponentProps<"section"> & {
	reportId: string;
}) {
	const t = useTranslations("modules.report.expenses");

	return (
		<section
			className={cn("", className)}
			data-slot="report-expenses-empty"
			{...props}
		>
			<ReportExpensesHeader reportId={reportId} />
			<div className="mt-12 flex w-full flex-col items-center justify-center rounded-lg">
				<div className="max-w-xs">
					<div className="w-fit rounded-sm bg-surface-2 p-2">
						<ReceiptIcon className="size-5 text-muted-foreground" />
					</div>
					<p className="mt-6 font-medium text-foreground text-sm">
						{t("emptyTitle")}
					</p>
					<p className="mt-1 text-muted-foreground text-sm">
						{t("emptyDescription")}
					</p>
				</div>
			</div>
		</section>
	);
}

function ExpenseActionMenu({
	expenseId,
	reportId,
	...props
}: React.ComponentProps<typeof Button> & {
	expenseId: string;
	reportId: string;
}) {
	const t = useTranslations("modules.report.expenses");
	const deleteHandleRef = useRef<ReturnType<
		typeof AlertDialogPrimitive.createHandle
	> | null>(null);
	if (!deleteHandleRef.current)
		deleteHandleRef.current = AlertDialogPrimitive.createHandle();
	const deleteHandle = deleteHandleRef.current;

	const editHandleRef = useRef<ReturnType<
		typeof DialogPrimitive.createHandle
	> | null>(null);
	if (!editHandleRef.current)
		editHandleRef.current = DialogPrimitive.createHandle();
	const editHandle = editHandleRef.current;

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger render={<Button {...props} />} />
				<DropdownMenuContent>
					<DropdownMenuGroup>
						<DropdownMenuItem onClick={() => editHandle.open(null)}>
							<PencilIcon /> {t("menu.edit")}
						</DropdownMenuItem>
						<DropdownMenuItem
							onClick={() => deleteHandle.open(null)}
							variant="destructive"
						>
							<TrashIcon /> {t("menu.delete")}
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
			<DeleteExpense
				expenseId={expenseId}
				handle={deleteHandle}
				reportId={reportId}
			/>
			<ReportUpdateExpense expenseId={expenseId} handle={editHandle} />
		</>
	);
}

function DeleteExpense({
	expenseId,
	reportId,
	...props
}: React.ComponentProps<typeof AlertDialog> & {
	expenseId: string;
	reportId: string;
}) {
	const t = useTranslations("modules.report.expenses");
	const tCommon = useTranslations("modules.report.common");
	const utils = api.useUtils();
	const deleteMutation = api.expense.delete.useMutation({
		onSuccess: () => {
			utils.report.financialSummary.invalidate({ id: reportId });
			utils.expense.list.invalidate({ reportId });
			props.handle?.close();
		},
		onError: (error) => {
			toast.error(t("toasts.deleteErrorTitle"), {
				description: error.message ?? tCommon("toasts.unexpectedError"),
			});
		},
	});

	return (
		<AlertDialog {...props}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>{t("deleteDialog.title")}</AlertDialogTitle>
					<AlertDialogDescription>
						{t("deleteDialog.description")}
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel>{tCommon("actions.cancel")}</AlertDialogCancel>
					<AlertDialogAction
						onClick={() => deleteMutation.mutate({ id: expenseId })}
						variant={"destructive"}
					>
						<TrashIcon />
						{t("deleteDialog.confirm")}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

export { ReportExpenses };
