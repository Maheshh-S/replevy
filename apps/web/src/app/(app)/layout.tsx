import { SidebarProvider } from "@replevy/ui";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AppOverlays } from "@/components/app-overlays";
import {
	isOrganizationAdminRole,
	isOrganizationOwnerRole,
} from "@/lib/organization";
import { ROUTES } from "@/lib/routes";
import { AppSidebar, BillingBanner } from "@/modules/shared";
import { db } from "@/server/db";
import { activeMemberRole } from "@/server/modules/membership";
import { requireOnboarded } from "@/server/modules/onboarding";
import { api, HydrateClient } from "@/trpc/server";

export default async function AppLayout({ children }: { children: ReactNode }) {
	// Not signed in, or not through onboarding, and this is as far as anyone
	// gets. The guard answers both, and the membership it read on the way is
	// handed back rather than queried again.
	const { session, hasMembership } = await requireOnboarded();

	if (!hasMembership) {
		redirect(ROUTES.ONBOARDING_NO_ORG());
	}

	// Run role lookup and minimal org switcher list in parallel on the server
	// so the sidebar renders immediately with zero client auth waterfall.
	const [role, memberships] = await Promise.all([
		activeMemberRole(),
		db.member.findMany({
			where: { userId: session.user.id },
			select: {
				organization: {
					select: { id: true, name: true, logo: true },
				},
			},
			orderBy: { createdAt: "asc" },
		}),
	]);

	const initialOrganizations = memberships.map((m) => m.organization);
	const initialActiveOrg =
		initialOrganizations.find(
			(org) => org.id === session.session.activeOrganizationId,
		) ??
		initialOrganizations[0] ??
		null;

	// Prefetched here rather than in the banner so every page under this layout
	// shares one answer, and so the banner and the billing page cannot disagree
	// about what state the organization is in.
	void api.billing.status.prefetch();

	const isOwner = isOrganizationOwnerRole(role);

	return (
		<SidebarProvider>
			{/* Hydrated too: its trial notice reads the prefetched status. */}
			<HydrateClient>
				<AppSidebar
					initialActiveOrg={initialActiveOrg}
					initialOrganizations={initialOrganizations}
					isOrgAdmin={isOrganizationAdminRole(role)}
					isOwner={isOwner}
				/>
			</HydrateClient>
			<main className="min-w-0 flex-1" id="main">
				<HydrateClient>
					<BillingBanner className="mx-6 mt-6" isOwner={isOwner} />
				</HydrateClient>
				{children}
			</main>
			<AppOverlays isAdmin={isOrganizationAdminRole(role)} />
		</SidebarProvider>
	);
}
