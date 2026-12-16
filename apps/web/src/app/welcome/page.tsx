import type { Metadata } from "next";
import { MarketingLanding } from "@/components/marketing-landing";

export const metadata: Metadata = {
	title: "Welcome",
	description:
		"The reimbursement record for finance teams: employees file receipts, managers approve, finance marks paid.",
};

export default function WelcomePage() {
	return <MarketingLanding />;
}
