import Link from "next/link";
import { useTranslations } from "next-intl";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { AuthError } from "./auth-error";
import { AuthForm } from "./auth-form";

function AuthContent({ className, ...props }: React.ComponentProps<"div">) {
	const t = useTranslations("modules.auth.content");

	return (
		<div
			className={cn("relative z-20 w-full max-w-[420px]", className)}
			{...props}
		>
			{/* DESIGN-DIRECTION-v2b §9.3: the wordmark is a label above the form;
			    the heading names the page's purpose. */}
			<p className="font-medium text-foreground text-lg">ReimburseX</p>
			<h1 className="mt-1 font-medium text-2xl text-foreground">{t("heading")}</h1>

			<div className="mt-6 rounded-2xl border border-border bg-card p-6">
				<AuthError />
				<AuthForm className="mt-4 first:mt-0" />
			</div>

			<p
				className={cn(
					"mt-6 text-center font-mono text-[10px] text-muted-foreground uppercase leading-relaxed tracking-[0.16em]",
					"[&_a]:text-foreground [&_a]:underline [&_a]:underline-offset-4",
				)}
			>
				{t.rich("legal", {
					terms: (chunks) => (
						<Link href={ROUTES.LEGAL_TERMS_AND_CONDITIONS()}>{chunks}</Link>
					),
					privacy: (chunks) => (
						<Link href={ROUTES.LEGAL_PRIVACY_POLICY()}>{chunks}</Link>
					),
					platform: (chunks) => (
						<Link href={ROUTES.LEGAL_PLATFORM_POLICIES()}>{chunks}</Link>
					),
				})}
			</p>
		</div>
	);
}

export { AuthContent };
