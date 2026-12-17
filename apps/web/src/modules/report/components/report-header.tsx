"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react";
import type { Report, ReportStatus } from "@reimbursex/db";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
	Button,
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuTrigger,
	Field,
	FieldDescription,
	FieldError,
	FieldLabel,
	Input,
	Separator,
	Skeleton,
	StatusBadge,
	Stepper,
} from "@reimbursex/ui";
import { useForm } from "@tanstack/react-form";
import { formatDistanceToNow } from "date-fns";
import { enIN } from "date-fns/locale";
import {
	CalculatorIcon,
	ChevronRightIcon,
	CopyIcon,
	CornerDownRightIcon,
	CreditCardIcon,
	FingerprintIcon,
	TextIcon,
	TrashIcon,
	UserIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import React from "react";
import { toast } from "sonner";
import z from "zod";
import { CurrencyAmount } from "@/components/currency-amount";
import { reportStatusKeys, useReportStatusLabel } from "@/lib/i18n-labels";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { useErrorDescription } from "@/modules/shared";
import { api } from "@/trpc/react";

function ReportHeader({
	className,
	reportId,
	...props
}: React.ComponentProps<"header"> & {
	reportId: string;
}) {
	const reportQuery = api.report.byId.useQuery({ id: reportId });

	if (reportQuery.isPending) {
		return <ReportHeaderLoading className={className} {...props} />;
	}

	if (reportQuery.error) {
		return <p>error</p>;
	}

	const { data: report } = reportQuery;

	return (
		<header
			className={cn("container", className)}
			data-slot="report-header"
			{...props}
		>
			<div className="mb-4 flex w-full items-end justify-start gap-1">
				<ReportHeaderBreadcrumb reportShortId={report.tag} />
				<HeaderStatusBadge className="flex md:hidden" status={report.status} />
				<ReportHeaderActions
					className="ms-auto mt-1 hidden md:flex"
					report={report}
				/>
			</div>
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<ReportHeaderTitle
						reportStatus={report.status}
						reportTitle={report.title}
					/>
					<ReportSubtitle
						className="mt-3"
						reportCreatedAt={report.createdAt}
						reportOwnerName={report.owner.name}
					/>
				</div>
				<ReportHeaderTotal reportId={report.id} />
			</div>
			<ReportLifecycleStepper status={report.status} />
			<ReportHeaderActions className="mt-8 flex md:hidden" report={report} />
		</header>
	);
}

function ReportHeaderBreadcrumb({
	className,
	reportShortId,
	...props
}: React.ComponentProps<"div"> & {
	reportShortId: string | number;
}) {
	const t = useTranslations("modules.report.header");
	const handleCopy = React.useCallback(() => {
		navigator.clipboard.writeText(reportShortId.toString());
	}, [reportShortId]);

	return (
		<div
			className={cn("flex items-center justify-start font-medium", className)}
			data-slot="report-header-breadcrumb"
			{...props}
		>
			<Link
				className="font-medium text-muted-foreground text-sm"
				href={ROUTES.USER_REPORTS_LIST()}
			>
				{t("breadcrumb")}
			</Link>
			<ChevronRightIcon className="ms-1 me-0 size-4 text-foreground-faint" />
			<Button
				className={
					"flex items-center justify-center gap-2 font-medium text-muted-foreground text-sm transition-colors hover:text-foreground"
				}
				onClick={handleCopy}
				size={"xs"}
				variant={"ghost"}
			>
				#{reportShortId}
				<CopyIcon className="size-4 opacity-0 transition-opacity group-hover/button:opacity-100" />
			</Button>
		</div>
	);
}

function ReportHeaderLoading({
	className,
	...props
}: React.ComponentProps<"header">) {
	return (
		<header
			className={cn(
				"container flex flex-col items-start justify-between gap-8 lg:flex-row",
				className,
			)}
			data-slot="report-header-loading"
			{...props}
		>
			<div className="">
				<Skeleton className="h-6 w-32" />
				<Skeleton className="my-4 h-10 w-72" />
				<Skeleton className="my-4 h-6 w-64" />
			</div>
			<div className="flex w-full flex-col items-start justify-start gap-4 sm:w-fit sm:flex-row">
				<Skeleton className="h-7 w-full sm:w-24" />
				<Skeleton className="h-7 w-full sm:w-24" />
				<Skeleton className="h-7 w-full sm:w-24" />
			</div>
		</header>
	);
}

function ReportHeaderTitle({
	className,
	reportStatus,
	reportTitle,
	...props
}: React.ComponentProps<"div"> & {
	reportStatus: ReportStatus;
	reportTitle: string;
}) {
	return (
		<div
			className={cn(
				"flex flex-col-reverse items-start justify-start gap-4 md:flex-row",
				className,
			)}
			data-slot="report-header-title"
			{...props}
		>
			<h1 className="font-medium text-foreground text-subheading">
				{reportTitle}
			</h1>
			<HeaderStatusBadge className="mt-1 hidden md:flex" status={reportStatus} />
		</div>
	);
}

function HeaderStatusBadge({
	className,
	status,
	...props
}: React.ComponentProps<"span"> & {
	status: ReportStatus;
}) {
	const statusLabel = useReportStatusLabel(status);

	return (
		<StatusBadge
			className={className}
			label={statusLabel}
			size="sm"
			state={status}
			{...props}
		/>
	);
}

function ReportHeaderTotal({ reportId }: { reportId: string }) {
	const t = useTranslations("modules.report.details");
	const financialQuery = api.report.financialSummary.useQuery({ id: reportId });

	if (financialQuery.isPending) {
		return <Skeleton className="h-10 w-36" />;
	}

	if (financialQuery.error) {
		return null;
	}

	return (
		<div className="text-end">
			<p className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.16em]">
				<bdi dir="ltr">{t("sum")}</bdi>
			</p>
			<p className="mt-1 font-mono text-4xl text-foreground tabular-nums">
				<bdi dir="ltr">
					<CurrencyAmount amount={financialQuery.data.totalAmount} />
				</bdi>
			</p>
		</div>
	);
}

const LIFECYCLE_STATUSES = [
	"DRAFT",
	"PENDING_APPROVAL",
	"NEEDS_REVISION",
	"ACCEPTED",
	"REJECTED",
	"PAID",
] as const satisfies readonly ReportStatus[];

function ReportLifecycleStepper({ status }: { status: ReportStatus }) {
	const tStatus = useTranslations("enums.reportStatus");
	const steps = LIFECYCLE_STATUSES.map((s) => ({
		key: s,
		label: tStatus(reportStatusKeys[s]),
	}));
	const current = LIFECYCLE_STATUSES.indexOf(status);

	return (
		<div className="mt-8">
			<div className="overflow-x-auto pb-1">
				<Stepper current={current} steps={steps} />
			</div>
			<Separator className="mt-6" />
		</div>
	);
}

function ReportSubtitle({
	className,
	reportOwnerName,
	reportCreatedAt,
	...props
}: React.ComponentProps<"div"> & {
	reportOwnerName: string;
	reportCreatedAt: Date;
}) {
	const t = useTranslations("modules.report.header");

	return (
		<div
			className={cn(
				"flex flex-nowrap items-start justify-start gap-2 font-mono text-muted-foreground text-xs",
				className,
			)}
			data-slot="report-subtitle"
			{...props}
		>
			<CornerDownRightIcon className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" />
			<div className="flex flex-col items-start justify-start gap-x-2 gap-y-1 sm:flex-row">
				<p>
					{t.rich("submittedBy", {
						bold: (chunks) => (
							<span className="font-medium text-foreground">{chunks}</span>
						),
						ownerName: reportOwnerName,
					})}
				</p>
				<p className="hidden shrink-0 sm:block">•</p>
				<p className="shrink-0">
					<bdi dir="ltr">
						{t("createdAgo", {
							timeAgo: formatDistanceToNow(reportCreatedAt, {
								addSuffix: true,
								locale: enIN,
							}),
						})}
					</bdi>
				</p>
			</div>
		</div>
	);
}

function ReportHeaderActions({
	className,
	report,
	...props
}: React.ComponentProps<"div"> & {
	report: Report;
}) {
	const t = useTranslations("modules.report.header.actions");

	return (
		<div
			className={cn(
				"flex w-full flex-col flex-nowrap items-center justify-center gap-4 sm:w-fit sm:flex-row",
				className,
			)}
			data-slot="report-header-actions"
			{...props}
		>
			<ReportHeaderCopyAction
				className={"w-full sm:w-fit"}
				report={report}
				variant={"outline"}
			>
				{t("copy")}
			</ReportHeaderCopyAction>
			<ReportHeaderEditAction
				className={"w-full sm:w-fit"}
				report={report}
				variant={"outline"}
			>
				{t("edit")}
			</ReportHeaderEditAction>

			<ReportHeaderSubmitAction className={"w-full sm:w-fit"} report={report}>
				{t("submit")}
			</ReportHeaderSubmitAction>
		</div>
	);
}

function ReportHeaderCopyAction({
	report,
	...props
}: React.ComponentProps<typeof Button> & {
	report: Report;
}) {
	const t = useTranslations("modules.report.header.copyAction");
	const financialQuery = api.report.financialSummary.useQuery({
		id: report.id,
	});

	if (financialQuery.isPending) {
		return <Button disabled {...props} />;
	}

	if (financialQuery.error) {
		return <Button disabled {...props} />;
	}

	const { data: financialSummary } = financialQuery;

	const copyActions = [
		{
			id: "id",
			icon: FingerprintIcon,
			title: t("id"),
			value: report.id,
		},
		{
			id: "iban",
			icon: CreditCardIcon,
			title: t("iban"),
			value: financialSummary.iban ?? "—",
		},
		{
			id: "name",
			icon: UserIcon,
			title: t("accountName"),
			value: financialSummary.ownerName ?? "—",
		},
		{
			id: "sum",
			icon: CalculatorIcon,
			title: t("sum"),
			value: financialSummary.totalAmount,
		},
		{
			id: "title",
			icon: TextIcon,
			title: t("title"),
			value: report.title,
		},
	];

	return (
		<DropdownMenu>
			<DropdownMenuTrigger render={<Button disableAnimation {...props} />} />
			<DropdownMenuContent align="center" className="min-w-48">
				<DropdownMenuGroup>
					{copyActions.map(({ icon: Icon, ...action }) => {
						return (
							<DropdownMenuItem
								key={action.id}
								onClick={() => {
									navigator.clipboard.writeText(action.value.toString());
									toast.success(t("copiedToast", { title: action.title }));
								}}
							>
								<Icon /> {t("copyLabel", { title: action.title })}
							</DropdownMenuItem>
						);
					})}
				</DropdownMenuGroup>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}

function ReportHeaderEditAction({
	report,
	disabled,
	...props
}: React.ComponentProps<typeof Button> & {
	report: Report;
}) {
	const t = useTranslations("modules.report.header.editMenu");
	const editTitleHandleRef = React.useRef<ReturnType<
		typeof AlertDialogPrimitive.createHandle
	> | null>(null);
	if (!editTitleHandleRef.current)
		editTitleHandleRef.current = AlertDialogPrimitive.createHandle();
	const editTitleHandle = editTitleHandleRef.current;

	const deleteHandleRef = React.useRef<ReturnType<
		typeof AlertDialogPrimitive.createHandle
	> | null>(null);
	if (!deleteHandleRef.current)
		deleteHandleRef.current = AlertDialogPrimitive.createHandle();
	const deleteHandle = deleteHandleRef.current;

	const disabledByStatus = React.useMemo(() => {
		return !(report.status === "DRAFT" || report.status === "NEEDS_REVISION");
	}, [report.status]);

	return (
		<>
			<DropdownMenu>
				<DropdownMenuTrigger
					render={
						<Button
							disableAnimation
							disabled={disabled || disabledByStatus}
							{...props}
						/>
					}
				/>
				<DropdownMenuContent align="center" className="min-w-48">
					<DropdownMenuGroup>
						<DropdownMenuItem onClick={() => editTitleHandle.open(null)}>
							<TextIcon /> {t("editTitle")}
						</DropdownMenuItem>
						<DropdownMenuItem
							disabled={
								!(report.status === "DRAFT" || report.status === "NEEDS_REVISION")
							}
							onClick={() => deleteHandle.open(null)}
							variant="destructive"
						>
							<TrashIcon /> {t("delete")}
						</DropdownMenuItem>
					</DropdownMenuGroup>
				</DropdownMenuContent>
			</DropdownMenu>
			<ReportHeaderEditTitle
				handle={editTitleHandle}
				reportId={report.id}
				reportTitle={report.title}
			/>
			<ReportHeaderDelete handle={deleteHandle} reportId={report.id} />
		</>
	);
}

const editTitleFormSchema = z.object({
	title: z.string().min(1, "report.editTitleRequired"),
});

function ReportHeaderEditTitle({
	reportId,
	reportTitle,
	...props
}: React.ComponentProps<typeof AlertDialog> & {
	reportId: string;
	reportTitle: string;
}) {
	const t = useTranslations("modules.report.header.editTitleDialog");
	const tToasts = useTranslations("modules.report.header.toasts");
	const utils = api.useUtils();
	const updateMutation = api.report.update.useMutation({
		onSuccess: () => {
			toast.success(tToasts("titleUpdated"));
			utils.report.byId.invalidate({ id: reportId });
			props.handle?.close();
		},
	});

	const form = useForm({
		defaultValues: {
			title: reportTitle,
		},
		validators: {
			onSubmit: editTitleFormSchema,
		},
		onSubmit: async ({ value }) => {
			updateMutation.mutate({
				id: reportId,
				title: value.title,
			});
		},
	});

	return (
		<AlertDialog data-slot="report-header-edit-title" {...props}>
			<AlertDialogContent className={"data-[size=default]:sm:max-w-md"}>
				<form
					id="update-report-title"
					onSubmit={(e) => {
						e.preventDefault();
						form.handleSubmit(e);
					}}
				>
					<AlertDialogHeader>
						<AlertDialogTitle>{t("title")}</AlertDialogTitle>
						<AlertDialogDescription>{t("description")}</AlertDialogDescription>
					</AlertDialogHeader>
					<div className="pt-8 pb-8">
						<form.Field
							children={(field) => {
								const isInvalid =
									field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel className="text-foreground" htmlFor={field.name}>
											{t("fieldLabel")}
										</FieldLabel>
										<Input
											aria-invalid={isInvalid}
											autoComplete="off"
											id={field.name}
											name={field.name}
											onBlur={field.handleBlur}
											onChange={(e) => field.handleChange(e.target.value)}
											placeholder={t("fieldPlaceholder")}
											value={field.state.value}
										/>
										<FieldDescription>{t("fieldHelper")}</FieldDescription>
										{isInvalid && <FieldError errors={field.state.meta.errors} />}
									</Field>
								);
							}}
							name="title"
						/>
					</div>
					<AlertDialogFooter>
						<AlertDialogCancel disabled={updateMutation.isPending}>
							{t("cancel")}
						</AlertDialogCancel>
						<AlertDialogAction
							disabled={updateMutation.isPending}
							form="update-report-title"
							type="submit"
						>
							{t("save")}
						</AlertDialogAction>
					</AlertDialogFooter>
				</form>
			</AlertDialogContent>
		</AlertDialog>
	);
}

function ReportHeaderDelete({
	reportId,
	...props
}: React.ComponentProps<typeof AlertDialog> & {
	reportId: string;
}) {
	const t = useTranslations("modules.report.header.deleteDialog");
	const tToasts = useTranslations("modules.report.header.toasts");
	const utils = api.useUtils();
	const router = useRouter();

	const deleteMutation = api.report.delete.useMutation({
		onSuccess() {
			toast.success(tToasts("deleteSuccess"));
			utils.report.list.invalidate();
			router.push(ROUTES.USER_DASHBOARD());
		},
		onError(error) {
			toast.error(tToasts("deleteErrorTitle"), {
				description: error.message ?? tToasts("deleteErrorDescription"),
			});
		},
	});

	const handleDelete = async () => {
		deleteMutation.mutate({
			id: reportId,
		});
	};

	return (
		<AlertDialog data-slot="report-header-delete-action" {...props}>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>{t("title")}</AlertDialogTitle>
					<AlertDialogDescription>{t("description")}</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel disabled={deleteMutation.isPending}>
						{t("cancel")}
					</AlertDialogCancel>
					<AlertDialogAction
						disabled={deleteMutation.isPending}
						onClick={handleDelete}
					>
						{t("confirm")}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

function ReportHeaderSubmitAction({
	report,
	disabled,
	...props
}: React.ComponentProps<typeof Button> & {
	report: Report;
}) {
	const t = useTranslations("modules.report.header.submitDialog");
	const tToasts = useTranslations("modules.report.header.toasts");
	const utils = api.useUtils();
	const handleRef = React.useRef<ReturnType<
		typeof AlertDialogPrimitive.createHandle
	> | null>(null);
	if (!handleRef.current)
		handleRef.current = AlertDialogPrimitive.createHandle();
	const handle = handleRef.current;

	const disabledByStatus = React.useMemo(() => {
		return !(report.status === "DRAFT" || report.status === "NEEDS_REVISION");
	}, [report.status]);

	const describeError = useErrorDescription();
	const submitMutation = api.report.submit.useMutation({
		onSuccess() {
			toast.success(tToasts("submitSuccess"));
			utils.report.byId.invalidate({ id: report.id });
			handle.close();
		},
		onError(error) {
			toast.error(tToasts("submitErrorTitle"), {
				description: describeError(error, tToasts("submitErrorDescription")),
			});
		},
	});

	const handleSubmit = async () => {
		submitMutation.mutate({
			id: report.id,
		});
	};

	// v2b §9.6: the submit action's presence/absence is the state signal —
	// outside DRAFT / NEEDS_REVISION there is no primary action to offer.
	if (disabledByStatus) {
		return null;
	}

	return (
		<AlertDialog data-slot="report-header-submit-action" handle={handle}>
			<AlertDialogTrigger
				render={<Button disabled={disabled || disabledByStatus} {...props} />}
			/>
			<AlertDialogContent>
				<AlertDialogHeader>
					<AlertDialogTitle>{t("title")}</AlertDialogTitle>
					<AlertDialogDescription>{t("description")}</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter>
					<AlertDialogCancel disabled={submitMutation.isPending}>
						{t("cancel")}
					</AlertDialogCancel>
					<AlertDialogAction
						disabled={submitMutation.isPending}
						onClick={handleSubmit}
					>
						{t("confirm")}
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	);
}

export { ReportHeader };
