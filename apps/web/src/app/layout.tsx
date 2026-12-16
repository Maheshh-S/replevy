import "@/styles/globals.css";

import { isRtlLocale } from "@reimbursex/i18n";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import type { Metadata } from "next";
import { Geist_Mono, Inter, Newsreader } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { CurrencyProvider } from "@/components/currency-provider";
import { Providers } from "@/components/providers";
import { SkipLink } from "@/components/skip-link";
import { Toaster } from "@/components/ui/sonner";
import { PublicEnvScript } from "@/lib/runtime-env/public-env-script";
import { TRPCReactProvider } from "@/trpc/react";

export const metadata: Metadata = {
	metadataBase: new URL(process.env.BETTER_AUTH_URL ?? "https://replevy.in"),
	title: {
		default: "Replevy — Expense reimbursement for finance teams",
		template: "%s | Replevy",
	},
	description:
		"An expense and reimbursement record for finance teams: employees file receipts, managers approve, finance marks paid — multi-currency, seven languages, every step attributed.",
	keywords: [
		"Replevy",
		"expense management",
		"reimbursement record",
		"multi-currency expense reports",
		"cost centre budgets",
		"GSTIN validation",
		"expense software for startups",
	],
	alternates: {
		canonical: "/",
	},
	robots: {
		index: true,
		follow: true,
	},
	icons: {
		// Light only (DESIGN.md §2) — no prefers-color-scheme dark icon.
		icon: "/icons/Replevy-icon-light-filled.svg",
		apple: "/icons/Replevy-icon-light-filled.svg",
	},
	openGraph: {
		title: "Replevy — Expense reimbursement for finance teams",
		description:
			"Employees file receipts, managers approve, finance marks paid — one exact record of every reimbursement, in seven languages.",
		images: ["/assets/replevy-logo-woodmark.png"],
		type: "website",
		siteName: "Replevy",
	},
	twitter: {
		card: "summary_large_image",
		title: "Replevy — Expense reimbursement for finance teams",
		description:
			"Employees file receipts, managers approve, finance marks paid — one exact record of every reimbursement, in seven languages.",
		images: ["/assets/replevy-logo-woodmark.png"],
	},
};

const inter = Inter({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-inter",
});

// DESIGN.md §3: Geist Mono is the data voice — amounts, dates, IDs, audit entries.
const geistMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-geist-mono",
});

// DESIGN-DIRECTION-v2: Newsreader is the marketing display serif (landing,
// share cover) — Latin-only; Arabic display falls back to Inter there.
const newsreader = Newsreader({
	subsets: ["latin"],
	style: ["normal", "italic"],
	variable: "--font-newsreader",
	display: "swap",
});

export default async function RootLayout({
	children,
}: Readonly<{ children: React.ReactNode }>) {
	const locale = await getLocale();

	return (
		<html
			className={`${inter.variable} ${geistMono.variable} ${newsreader.variable}`}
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
