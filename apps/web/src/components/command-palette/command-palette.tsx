"use client";

import { Dialog, DialogContent, DialogTitle } from "@reimbursex/ui";
import { Command } from "cmdk";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { ROUTES } from "@/lib/routes";

export type CommandPaletteProps = {
	/** Whether the active member is an org admin (gates the admin groups). */
	isAdmin: boolean;
};

/**
 * CommandPalette — pattern 6: Cmd/Ctrl+K navigation + admin decision entry
 * (locked Q1: no creation commands). cmdk inside our Dialog; sentence-case
 * group headers; footer keycap hints in the mono voice; the report-ID query
 * opens the review page for admins — no one-shot destructive action ever
 * runs from here.
 */
export function CommandPalette({ isAdmin }: CommandPaletteProps) {
	const t = useTranslations("modules.commandPalette");
	const tNav = useTranslations("modules.shared.sidebar.nav");
	const tAdmin = useTranslations("modules.shared.sidebar.admin");
	const router = useRouter();
	const pathname = usePathname();
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState("");

	useEffect(() => {
		const onKey = (event: KeyboardEvent) => {
			if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
				event.preventDefault();
				setOpen((v) => !v);
			}
		};
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, []);

	useEffect(() => {
		if (!open) setQuery("");
	}, [open]);

	const go = (href: string) => {
		setOpen(false);
		router.push(href);
	};

	// Admin decision context: a report the user typed by number, or the one
	// they are already reviewing. Decisions themselves stay on the review
	// page's own confirmation flow — the palette only navigates.
	const reportIdFromQuery = /^\d+$/.exec(query.trim())?.[0];
	const reportIdFromPath = /^\/admin\/reports\/([^/]+)$/.exec(pathname)?.[1];
	const reportId = reportIdFromQuery ?? reportIdFromPath;

	return (
		<Dialog onOpenChange={setOpen} open={open}>
			<DialogContent
				aria-describedby={undefined}
				className="max-w-lg gap-0 overflow-hidden p-0"
			>
				<DialogTitle className="sr-only">{t("label")}</DialogTitle>
				<Command loop>
					<Command.Input
						aria-label={t("label")}
						className="h-12 w-full border-border border-b bg-transparent px-5 text-[15px] text-foreground outline-none placeholder:font-mono placeholder:text-muted-foreground"
						onValueChange={setQuery}
						placeholder={t("open")}
						value={query}
					/>
					<Command.List className="max-h-80 overflow-y-auto p-2">
						<Command.Empty className="flex flex-col gap-1 px-3 py-6 text-center text-[13px] text-muted-foreground">
							<span>{t("noResults", { query })}</span>
							<span>{t("noResultsHint")}</span>
						</Command.Empty>
						<Command.Group
							className="text-muted-foreground aria-selected:bg-surface-hover aria-selected:text-foreground [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[13px] [&_[cmdk-item]]:flex [&_[cmdk-item]]:cursor-pointer [&_[cmdk-item]]:items-center [&_[cmdk-item]]:gap-2 [&_[cmdk-item]]:rounded-md [&_[cmdk-item]]:px-3 [&_[cmdk-item]]:py-2 [&_[cmdk-item]]:text-[15px] [&_[cmdk-item]]:text-foreground [&_[cmdk-item]]:transition-colors"
							heading={t("navigation")}
						>
							<Command.Item onSelect={() => go(ROUTES.USER_DASHBOARD())}>
								{tNav("dashboard")}
							</Command.Item>
							<Command.Item onSelect={() => go(ROUTES.USER_REPORTS_LIST())}>
								{tNav("myReports")}
							</Command.Item>
							<Command.Item onSelect={() => go(ROUTES.USER_PRE_SPEND())}>
								{tNav("preSpend")}
							</Command.Item>
							<Command.Item onSelect={() => go(ROUTES.SETTINGS())}>
								{tNav("settings")}
							</Command.Item>
						</Command.Group>
						{isAdmin ? (
							<Command.Group
								className="text-muted-foreground aria-selected:bg-surface-hover aria-selected:text-foreground [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-[13px] [&_[cmdk-item]]:flex [&_[cmdk-item]]:cursor-pointer [&_[cmdk-item]]:items-center [&_[cmdk-item]]:gap-2 [&_[cmdk-item]]:rounded-md [&_[cmdk-item]]:px-3 [&_[cmdk-item]]:py-2 [&_[cmdk-item]]:text-[15px] [&_[cmdk-item]]:text-foreground [&_[cmdk-item]]:transition-colors"
								heading={t("adminActions")}
							>
								<Command.Item onSelect={() => go(ROUTES.ADMIN_REVIEW_OVERVIEW())}>
									{tAdmin("reports")}
								</Command.Item>
								<Command.Item onSelect={() => go(ROUTES.ADMIN_REPORTING())}>
									{tAdmin("reporting")}
								</Command.Item>
								{reportId ? (
									<Command.Item
										onSelect={() => go(ROUTES.ADMIN_REVIEW_REPORT(reportId))}
										value={`report-${reportId} ${t("openReport", { id: reportId })}`}
									>
										{t("openReport", { id: reportId })}
									</Command.Item>
								) : null}
							</Command.Group>
						) : null}
					</Command.List>
					<p
						className="border-border border-t px-5 py-2.5 font-mono text-[13px] text-muted-foreground"
						data-slot="command-palette-hints"
					>
						<bdi dir="ltr">{t("hints")}</bdi>
					</p>
				</Command>
			</DialogContent>
		</Dialog>
	);
}
