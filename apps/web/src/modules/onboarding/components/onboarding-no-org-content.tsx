import { ArrowRightIcon, BuildingIcon } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { OnboardingCreateOrganizationForm } from "./onboarding-create-organization-form";
import {
	type OnboardingInvitation,
	OnboardingInvitationList,
} from "./onboarding-invitation-list";
import { OnboardingSendVerificationButton } from "./onboarding-send-verification-button";
import { OnboardingTitle } from "./primtives/onboarding-text";

/**
 * Belonging to nothing, after having belonged to something.
 *
 * The same two offers the organization step makes — an invitation to accept,
 * an organization to create — shown to the opposite population: people who
 * finished onboarding and have since been removed from their last
 * organization, or who deleted it. They keep the offers and lose the flow,
 * which is why this lives beside `(flow)` rather than inside it.
 */
async function OnboardingNoOrgContent({
	className,
	userEmail,
	emailVerified,
	isPlatformAdmin,
	invitations,
	...props
}: React.ComponentProps<"div"> & {
	userEmail: string;
	emailVerified: boolean;
	isPlatformAdmin: boolean;
	invitations: OnboardingInvitation[];
}) {
	const t = await getTranslations("modules.noOrg");

	return (
		<div
			className={cn("max-w-sm", className)}
			data-slot="onboarding-no-org-content"
			{...props}
		>
			<div className="mb-8 w-fit rounded-md bg-muted p-2 ring-1 ring-border">
				<BuildingIcon className="size-5 text-muted-foreground" />
			</div>
			<OnboardingTitle className="mt-10">{t("title")}</OnboardingTitle>
			<p className="mt-0.5 text-base-500 text-sm">
				{t("subtitle", { email: userEmail })}
			</p>

			{isPlatformAdmin && (
				// A platform administrator belonging to nothing is how the system is
				// bootstrapped. Without this link the one page they land on has no
				// route to the organizations they are here to create.
				<Link
					className="mt-6 flex w-fit items-center gap-1.5 font-medium text-accent-600 text-sm"
					href={ROUTES.SETTINGS_ADMIN_ORGS()}
				>
					{t("manageOrgs")}
					<ArrowRightIcon className="size-3.5 shrink-0" />
				</Link>
			)}

			{invitations.length > 0 && (
				<div className="mt-8">
					<h2 className="font-medium text-foreground text-sm">
						{t("invitationsTitle")}
					</h2>
					<p className="mt-1 text-muted-foreground text-sm">
						{t("invitationsHint")}
					</p>
					<OnboardingInvitationList className="mt-3" invitations={invitations} />
				</div>
			)}

			<div className="mt-8 border-border border-t">
				{emailVerified ? (
					<OnboardingCreateOrganizationForm className="mt-3" userEmail={userEmail} />
				) : (
					<div className="mt-3 rounded-md bg-status-pending/10 px-3 py-2">
						<p className="text-sm text-status-pending-ink">
							{t("needsVerification", { email: userEmail })}
						</p>
						{/* The ask appears where it matters, with the action that
						    answers it — a gate with no way through is just a wall
						    (ADR-0008). */}
						<OnboardingSendVerificationButton
							callbackURL={ROUTES.ONBOARDING_NO_ORG()}
							className="mt-2"
							email={userEmail}
							size={"sm"}
							variant={"outline"}
						/>
					</div>
				)}
			</div>
		</div>
	);
}

export { OnboardingNoOrgContent };
