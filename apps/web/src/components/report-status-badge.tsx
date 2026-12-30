"use client";

import type { ReportStatus } from "@replevy/db";
import { StatusBadge } from "@replevy/ui";
import type React from "react";

import { useReportStatusLabel } from "@/lib/i18n-labels";

export function ReportStatusBadge({
	status,
	...props
}: Omit<React.ComponentProps<typeof StatusBadge>, "state" | "label"> & {
	status: ReportStatus;
}) {
	const statusLabel = useReportStatusLabel(status);

	return <StatusBadge label={statusLabel} state={status} {...props} />;
}
