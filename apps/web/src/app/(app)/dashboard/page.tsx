import type { Metadata } from "next";
import { DashboardContent } from "@/modules/dashboard";

export const metadata: Metadata = {
	title: "Dashboard",
};

export default async function DashboardPage() {
	return <DashboardContent />;
}
