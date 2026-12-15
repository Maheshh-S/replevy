import type { Metadata } from "next";
import { ReportsContent } from "@/modules/reports";

export const metadata: Metadata = {
	title: "Reports",
};

export default async function ServerPage() {
	return <ReportsContent />;
}
