import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MarketingLanding } from "@/components/marketing-landing";
import { ROUTES } from "@/lib/routes";
import { getCurrentSession } from "@/server/better-auth/session";

export const metadata: Metadata = {
	title: "ReimburseX — Expense reimbursement for finance teams",
	description:
		"An expense and reimbursement record for finance teams: employees file receipts, managers approve, finance marks paid — multi-currency, seven languages, every step attributed.",
	alternates: {
		canonical: "/",
	},
};

export default async function HomePage() {
	const session = await getCurrentSession();
	if (session?.user) {
		redirect(ROUTES.USER_DASHBOARD());
	}

	return <MarketingLanding />;
}
