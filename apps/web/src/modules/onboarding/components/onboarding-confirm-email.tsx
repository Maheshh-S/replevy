import { MailIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { OnboardingSendVerificationButton } from "./onboarding-send-verification-button";

/**
 * "Please confirm your email address", and the button that sends the link.
 *
 * Both ways in can verify an address on their own — a magic link is proof that
 * the mailbox was read, and a work or school tenant that proved the address's
 * domain says so in the token (ADR-0008, ADR-0010). This is for the cases those
 * do not cover: a personal Microsoft account, or a work account on a domain its
 * tenant has not proved, whose address Replevy has been told about and has not
 * confirmed.
 */
async function OnboardingConfirmEmail({
	className,
	email,
	...props
}: React.ComponentProps<"div"> & { email: string }) {
	const t = await getTranslations("modules.onboarding.confirmEmail");

	return (
		<div
			className={cn(className)}
			data-slot="onboarding-confirm-email"
			{...props}
		>
			<div className="mb-8 w-fit rounded-md bg-muted p-2 ring-1 ring-border">
				<MailIcon className="size-5 text-muted-foreground" />
			</div>
			<h1 className="font-medium text-[22px] text-foreground leading-tight">
				{t("title")}
			</h1>
			<p className="mt-1.5 max-w-prose text-muted-foreground text-sm">
				{t("subtitle", { email })}
			</p>

			<OnboardingSendVerificationButton
				callbackURL={ROUTES.ONBOARDING()}
				className="mt-8 h-12 w-full"
				email={email}
			/>

			<p className="mt-3 text-center text-muted-foreground text-xs">
				{t("afterHint")}
			</p>
		</div>
	);
}

export { OnboardingConfirmEmail };
