"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type React from "react";
import { cn } from "@/lib/utils";
import { settingsRoutes } from "../lib/routes";
import type { SettingsGroup as SettingsGroupType } from "../lib/types";
import { useSettingsGroup } from "../lib/use-settings-group";
import { SettingsTitle } from "./settings-typography";

function SettingsContent({
	className,
	...props
}: React.ComponentProps<"main">) {
	const t = useTranslations("modules.settings.overview");

	return (
		<main
			className={cn("py-16", className)}
			data-slot="settings-content"
			id="main"
			{...props}
		>
			<div className="container max-w-3xl">
				<SettingsTitle>Settings</SettingsTitle>
			</div>
			<div className="mt-12 space-y-14">
				{settingsRoutes.map((group) => (
					<SettingsGroup group={group} key={group.label} />
				))}
			</div>
			<section className="container mt-12 max-w-3xl">
				<p className="text-muted-foreground text-xs">
					{t.rich("contactText", {
						link: (chunks) => (
							<Link
								className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
								href={"#"}
							>
								{chunks}
							</Link>
						),
					})}
				</p>
			</section>
		</main>
	);
}

function SettingsGroup({
	className,
	group,
	...props
}: React.ComponentProps<"div"> & {
	group: SettingsGroupType;
}) {
	const { visible, items } = useSettingsGroup(group);

	if (!visible) {
		return null;
	}

	return (
		<div
			className={cn("container max-w-3xl", className)}
			data-slot="settings-group"
			{...props}
		>
			<h2 className="font-medium font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
				<bdi dir="ltr">{group.label}</bdi>
			</h2>

			<div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
				{items.map(({ icon: Icon, ...item }) => (
					<div
						className="relative rounded-2xl border border-border bg-surface-2 p-6"
						key={item.label}
					>
						<Icon className="size-5 text-muted-foreground" />
						<Link
							className="mt-4 block font-medium text-[15px] text-foreground underline-offset-4 hover:underline"
							href={item.href}
						>
							{item.label}
							<span className="absolute inset-0 h-full w-full" />
						</Link>
						<p className="mt-1.5 text-muted-foreground text-sm leading-relaxed">
							{item.description}
						</p>
						<span className="mt-4 flex items-center gap-1.5 font-medium text-foreground text-sm">
							Open <ArrowRightIcon className="size-4 rtl:-scale-x-100" />
						</span>
					</div>
				))}
			</div>
		</div>
	);
}

export { SettingsContent };
