import type { Metadata } from "next";
import { ReportContent } from "@/modules/report";

export const metadata: Metadata = {
	title: "Report",
};

export default async function ServerPage({
	params,
}: PageProps<"/reports/[id]">) {
	const { id: reportId } = await params;

	return <ReportContent reportId={reportId} />;
}
