import { Button } from "@reimbursex/ui";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

/**
 * The page a magic link lands on: one button that signs the person in.
 *
 * The button is the point. A mail scanner that fetches the link reaches this
 * page and stops; only a person pressing the button opens the endpoint that
 * spends the token. A plain GET form rather than a script, so it is a real
 * navigation — the endpoint's cookie and its redirects to the dashboard, to
 * onboarding, or back to sign-in with an error all work as before — and so it
 * works without JavaScript.
 *
 * Note (Prompt #2): `/auth/magic-link` is this confirm landing, not a request
 * form — the request form lives on `/auth`. Flow untouched; restyled only.
 */
function AuthMagicLinkConfirm({
	className,
	params,
	...props
}: React.ComponentProps<"div"> & {
	/** The link's own query, handed on to the endpoint unchanged. */
	params: Record<string, string>;
}) {
	const t = useTranslations("modules.auth.magicLink");
	const tSent = useTranslations("modules.auth.magicLinkSent");

	return (
		<div
			className={cn("relative z-20 w-full max-w-[420px]", className)}
			{...props}
		>
			<p className="font-medium text-foreground text-lg">ReimburseX</p>
			<div className="mt-6 rounded-2xl border border-border bg-card p-6">
				<h1 className="font-medium text-2xl text-foreground">{t("title")}</h1>
				<p className="mt-2 text-muted-foreground text-sm leading-relaxed">
					{t("body")}
				</p>

				<form
					action={ROUTES.AUTH_MAGIC_LINK_VERIFY()}
					className="mt-6"
					method="get"
				>
					{Object.entries(params).map(([name, value]) => (
						<input key={name} name={name} type="hidden" value={value} />
					))}
					<Button className="h-12 w-full" size="lg" type="submit">
						{t("submit")}
					</Button>
				</form>

				<Link
					className="mt-5 block w-fit font-medium text-foreground text-sm underline underline-offset-4 transition-colors hover:text-muted-foreground"
					href={ROUTES.AUTH()}
				>
					{tSent("back")}
				</Link>
			</div>
		</div>
	);
}

export { AuthMagicLinkConfirm };
