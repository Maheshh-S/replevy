import { ChevronLeftIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import type React from "react";
import { ROUTES } from "@/lib/routes";

function SettingsRoutesLayout({ children }: React.PropsWithChildren) {
	const t = useTranslations("modules.settings.actions");

	return (
		<main className="min-h-svh py-12" id="main">
			<div className="container mb-4">
				<Link
					className="flex w-fit items-center justify-center gap-1.5 text-muted-foreground text-sm underline-offset-4 transition-colors hover:text-foreground hover:underline"
					href={ROUTES.SETTINGS()}
				>
					<ChevronLeftIcon className="size-3.5" /> {t("back")}
				</Link>
			</div>
			{children}
		</main>
	);
}

export { SettingsRoutesLayout };
