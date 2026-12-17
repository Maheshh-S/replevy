"use client";

import { Button, Skeleton } from "@reimbursex/ui";
import { DownloadIcon, FileIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { cn, formatBytes } from "@/lib/utils";
import { api, type RouterOutputs } from "@/trpc/react";

// Derived from the endpoint rather than the Prisma model: the list projection
// deliberately omits the storage key, and this type should follow it.
type Attachment = RouterOutputs["attachment"]["listForReport"][number];

function ReportAttachments({
	className,
	reportId,
	...props
}: React.ComponentProps<"section"> & {
	reportId: string;
}) {
	const t = useTranslations("modules.report.attachments");
	const attachmentsQuery = api.attachment.listForReport.useQuery({
		id: reportId,
	});
	const reportQuery = api.report.byId.useQuery({ id: reportId });
	const canDelete =
		reportQuery.data?.status === "DRAFT" ||
		reportQuery.data?.status === "NEEDS_REVISION";

	if (attachmentsQuery.isPending) {
		return <AttachmentsLoading className={className} {...props} />;
	}

	if (attachmentsQuery.error) {
		return <p>{t("loadError")}</p>;
	}

	const { data: attachments } = attachmentsQuery;

	if (attachments.length === 0) {
		return <AttachmentsEmpty className={className} {...props} />;
	}

	return (
		<section
			className={cn("", className)}
			data-slot="report-attachments"
			{...props}
		>
			<AttachmentsHeader />
			<AttachmentsList
				attachments={attachments}
				canDelete={canDelete}
				className="mt-6"
				reportId={reportId}
			/>
		</section>
	);
}

function AttachmentsHeader({
	className,
	...props
}: React.ComponentProps<"div">) {
	const t = useTranslations("modules.report.attachments");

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
		</div>
	);
}

function AttachmentsEmpty({
	className,
	...props
}: React.ComponentProps<"section">) {
	const t = useTranslations("modules.report.attachments");

	return (
		<section
			className={cn("", className)}
			data-slot="report-attachments-empty"
			{...props}
		>
			<AttachmentsHeader />
			<div className="mt-12 flex w-full flex-col items-center justify-center rounded-lg">
				<div className="max-w-xs">
					<div className="w-fit rounded-sm bg-surface-2 p-2">
						<FileIcon className="size-5 text-muted-foreground" />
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

function AttachmentsLoading({
	className,
	...props
}: React.ComponentProps<"section">) {
	return (
		<section
			className={cn("", className)}
			data-slot="report-attachments-loading"
			{...props}
		>
			<AttachmentsHeader />
			<Skeleton className="mt-6 h-24 w-full" />
		</section>
	);
}

function AttachmentsList({
	className,
	attachments,
	canDelete,
	reportId,
	...props
}: React.ComponentProps<"ul"> & {
	attachments: Attachment[];
	canDelete: boolean;
	reportId: string;
}) {
	return (
		<ul
			className={cn("grid gap-3 sm:grid-cols-2", className)}
			data-slot="attachments-list"
			{...props}
		>
			{attachments.map((attachment) => (
				<AttachmentRow
					attachment={attachment}
					canDelete={canDelete}
					key={attachment.id}
					reportId={reportId}
				/>
			))}
		</ul>
	);
}

function AttachmentRow({
	className,
	attachment,
	canDelete,
	reportId,
	...props
}: React.ComponentProps<"li"> & {
	attachment: Attachment;
	canDelete: boolean;
	reportId: string;
}) {
	const t = useTranslations("modules.report.attachments");
	const tCommon = useTranslations("modules.report.common");
	const utils = api.useUtils();
	const downloadMutation = api.attachment.getDownloadUrl.useMutation();
	const deleteMutation = api.attachment.delete.useMutation({
		onSuccess: () => {
			toast.success(t("toasts.deleteSuccess"));
			utils.attachment.listForReport.invalidate({ id: reportId });
		},
		onError: (error) => {
			toast.error(t("toasts.deleteErrorTitle"), {
				description: error.message ?? t("toasts.deleteErrorDescription"),
			});
		},
	});

	const handleDelete = () => {
		deleteMutation.mutate({
			id: attachment.id,
		});
	};

	function handleDownload() {
		toast.promise(
			downloadMutation.mutateAsync({ id: attachment.id }).then((result) => {
				window.location.href = result.url;
			}),
			{
				loading: tCommon("toasts.downloadPreparing"),
				success: tCommon("toasts.downloadStarted"),
				error: (error) => {
					return {
						message: t("toasts.downloadErrorTitle"),
						description: error.message ?? t("toasts.downloadErrorDescription"),
					};
				},
			},
		);
	}

	return (
		<li
			className={cn(
				"group/row flex items-center gap-4 rounded-2xl border border-border bg-surface-2 p-4 group-data-[pending=true]/row:opacity-60",
				className,
			)}
			data-pending={deleteMutation.isPending}
			data-slot="attachment-row"
			{...props}
		>
			<div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card">
				<FileIcon className="size-5 text-muted-foreground" />
			</div>
			<div className="min-w-0 space-y-0.5">
				<p className="break-all font-mono text-foreground text-xs">
					{attachment.originalName}
				</p>
				<p className="font-mono text-[11px] text-muted-foreground tabular-nums">
					<bdi dir="ltr">{formatBytes(attachment.size)}</bdi>
				</p>
			</div>
			<div className="ms-auto flex shrink-0 items-center gap-2">
				<Button
					aria-label={t("downloadAriaLabel")}
					disabled={deleteMutation.isPending || downloadMutation.isPending}
					onClick={handleDownload}
					size={"icon-sm"}
					variant={"outline"}
				>
					<DownloadIcon />
				</Button>
				{canDelete && (
					<button
						className="font-medium text-destructive text-sm underline underline-offset-4 transition-colors hover:opacity-80 disabled:opacity-50"
						disabled={deleteMutation.isPending}
						onClick={handleDelete}
						type="button"
					>
						{t("remove")}
					</button>
				)}
			</div>
		</li>
	);
}

export { ReportAttachments };
