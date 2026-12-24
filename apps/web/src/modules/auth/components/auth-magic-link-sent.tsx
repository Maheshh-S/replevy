"use client";

import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

function AuthMagicLinkSent({
	className,
	...props
}: React.ComponentProps<"div">) {
	const t = useTranslations("modules.auth.magicLinkSent");
	const params = useSearchParams();

	// The address is named where it is known. Somebody who reached this page
	// without it — a shared link, a stripped query — is told what happened in
	// the general terms that are still true.
	const email = params.get("email");

	return (
		<div
			className={cn("relative z-20 w-full max-w-[420px]", className)}
			{...props}
		>
			<p className="font-medium text-foreground text-lg">ReimburseX</p>
			<div className="mt-6 rounded-2xl border border-border bg-card p-6">
				<h1 className="font-medium text-2xl text-foreground">{t("title")}</h1>
				<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
					{email
						? t.rich("body", {
								address: (chunks) => (
									<span className="font-medium text-foreground">{chunks}</span>
								),
								email,
							})
						: t("bodyWithoutAddress")}
				</p>

				<Link
					className="mt-6 flex w-fit items-center justify-center gap-1.5 font-medium text-foreground text-sm underline underline-offset-4 transition-colors hover:text-muted-foreground"
					href={ROUTES.AUTH()}
				>
					<ArrowLeftIcon aria-hidden="true" className="size-3.5 shrink-0" />
					{t("back")}
				</Link>
			</div>
		</div>
	);
}

export { AuthMagicLinkSent };
