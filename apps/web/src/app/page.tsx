import type { Metadata } from "next";
import { MarketingLanding } from "@/components/marketing-landing";
import { getCurrentSession } from "@/server/better-auth/session";

export const metadata: Metadata = {
	title: "Replevy — Expense reimbursement for finance teams",
	description:
		"An expense and reimbursement record for finance teams: employees file receipts, managers approve, finance marks paid — multi-currency, seven languages, every step attributed.",
	alternates: {
		canonical: "/",
	},
};

export default async function HomePage() {
	const session = await getCurrentSession();

	return <MarketingLanding isSignedIn={Boolean(session?.user)} />;
}
