import "@/styles/globals.css";

import { isRtlLocale } from "@reimbursex/i18n";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { Metadata } from "next";
import {
	Bricolage_Grotesque,
	Geist_Mono,
	Plus_Jakarta_Sans,
} from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { CurrencyProvider } from "@/components/currency-provider";
import { Providers } from "@/components/providers";
import { SkipLink } from "@/components/skip-link";
import { Toaster } from "@/components/ui/sonner";
import { PublicEnvScript } from "@/lib/runtime-env/public-env-script";
import { TRPCReactProvider } from "@/trpc/react";

export const metadata: Metadata = {
	metadataBase: new URL(
		process.env.BETTER_AUTH_URL ?? "https://reimbursex.maheshs.tech",
	),
	title: {
		default: "ReimburseX — Expense & Reimbursement Platform for Modern Teams",
		template: "%s | ReimburseX",
	},
	description:
		"Multi-currency expense & reimbursement platform with 13-tool Streamable HTTP MCP for Claude and Cursor, pre-spend approvals, cost centre budgets, and instant UPI QR payouts.",
	keywords: [
		"ReimburseX",
		"expense management",
		"reimbursement platform",
		"MCP expense server",
		"multi-currency expense reports",
		"cost centre budgets",
		"GSTIN validation",
		"UPI QR reimbursements",
	],
	alternates: {
		canonical: "/",
	},
	robots: {
		index: true,
		follow: true,
	},
	icons: {
		icon: "/icons/reimbursex-mark.svg",
		apple: "/icons/reimbursex-mark.svg",
	},
	openGraph: {
		title: "ReimburseX — Expense & Reimbursement Platform for Modern Teams",
		description:
			"Employees file via web or AI agent (MCP), managers approve against cost centre rules, finance settles via UPI QR or bank transfer — in 30+ currencies and 7 languages.",
		images: ["/assets/replevy-logo-woodmark.png"],
		type: "website",
		siteName: "ReimburseX",
	},
	twitter: {
		card: "summary_large_image",
		title: "ReimburseX — Expense & Reimbursement Platform for Modern Teams",
		description:
			"Employees file via web or AI agent (MCP), managers approve against cost centre rules, finance settles via UPI QR or bank transfer — in 30+ currencies and 7 languages.",
		images: ["/assets/replevy-logo-woodmark.png"],
	},
};

const displaySans = Bricolage_Grotesque({
	subsets: ["latin"],
	variable: "--font-display",
	display: "swap",
});

const bodySans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	variable: "--font-sequel-sans",
	display: "swap",
});

// Data/tabular mono kept only for receipt IDs, UTRs, and code blocks.
const geistMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-geist-mono",
});

export default async function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	const locale = await getLocale();

	return (
		<html
			className={`${displaySans.variable} ${bodySans.variable} ${geistMono.variable}`}
			dir={isRtlLocale(locale) ? "rtl" : "ltr"}
			lang={locale}
			suppressHydrationWarning
		>
			<head>
				{/* Injects runtime public env before deferred client bundles run. */}
				<PublicEnvScript />
			</head>
			<body className="min-h-screen bg-background font-sans antialiased">
				<NextIntlClientProvider>
					<SkipLink />
					<Providers>
						<TRPCReactProvider>
							<CurrencyProvider>{children}</CurrencyProvider>
							{process.env.NODE_ENV === "development" ? <ReactQueryDevtools /> : null}
						</TRPCReactProvider>
						<Toaster />
					</Providers>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
