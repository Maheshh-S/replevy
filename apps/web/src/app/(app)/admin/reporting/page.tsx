import type { Metadata } from "next";
import { ReportingContent } from "@/modules/reporting";

export const metadata: Metadata = {
	title: "Reporting — Admin",
};

export default async function ServerPage() {
	return <ReportingContent />;
}
