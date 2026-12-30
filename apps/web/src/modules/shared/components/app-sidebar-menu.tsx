"use client";

import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuPortal,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
	Skeleton,
} from "@replevy/ui";
import { useQueryClient } from "@tanstack/react-query";
import {
	Building2Icon,
	CheckIcon,
	ChevronDownIcon,
	Loader2Icon,
	LogOutIcon,
	SettingsIcon,
	UserIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import type React from "react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { authClient } from "@/server/better-auth/client";
import { useSwitchOrganization } from "../hooks";

export type SidebarOrganization = {
	id: string;
	name: string;
	logo?: string | null;
};

function AppSidebarMenu({
	triggerClassName,
	initialActiveOrg = null,
	initialOrganizations = [],
	...props
}: React.ComponentProps<typeof DropdownMenu> & {
	triggerClassName?: string;
	initialActiveOrg?: SidebarOrganization | null;
	initialOrganizations?: SidebarOrganization[];
}) {
	const [optimisticOrg, setOptimisticOrg] = useState<SidebarOrganization | null>(
		initialActiveOrg,
	);
	const [switchingOrgId, setSwitchingOrgId] = useState<string | null>(null);
	const syncedServerOrgRef = useRef<string | null>(null);

	// Keep local state in sync whenever SSR passes a newer active org.
	useEffect(() => {
		if (initialActiveOrg?.id) {
			setOptimisticOrg(initialActiveOrg);
		}
	}, [initialActiveOrg]);

	// Only fall back to Better Auth's client hooks if SSR didn't supply orgs.
	const needsClientFetch = initialOrganizations.length === 0;
	const activeOrgQuery = authClient.useActiveOrganization();
	const organizationsQuery = authClient.useListOrganizations();
	const switchOrganization = useSwitchOrganization();

	const organizations: SidebarOrganization[] =
		initialOrganizations.length > 0
			? initialOrganizations
			: (organizationsQuery.data ?? []);

	const activeOrg: SidebarOrganization | null =
		optimisticOrg ??
		(activeOrgQuery.data
			? {
					id: activeOrgQuery.data.id,
					name: activeOrgQuery.data.name,
					logo: activeOrgQuery.data.logo,
				}
			: (organizations[0] ?? null));

	// If Better Auth client session has no activeOrganizationId yet (e.g. stale
	// cookieCache after onboarding), quietly align it in the background once.
	useEffect(() => {
		if (!activeOrg?.id) return;
		if (activeOrgQuery.isPending) return;
		if (activeOrgQuery.data?.id === activeOrg.id) return;
		if (syncedServerOrgRef.current === activeOrg.id) return;
		syncedServerOrgRef.current = activeOrg.id;
		void switchOrganization(activeOrg.id).then((ok) => {
			if (ok) {
				void activeOrgQuery.refetch();
			}
		});
	}, [
		activeOrg?.id,
		activeOrgQuery.isPending,
		activeOrgQuery.data?.id,
		activeOrgQuery.refetch,
		switchOrganization,
	]);

	const isLoading =
		needsClientFetch &&
		!activeOrg &&
		(activeOrgQuery.isPending || organizationsQuery.isPending);

	return (
		<DropdownMenu data-slot="app-sidebar-menu" {...props}>
			<SidebarMenuTrigger
				activeOrg={activeOrg}
				className={triggerClassName}
				isLoading={isLoading}
				isSwitching={switchingOrgId !== null}
			/>
			<SidebarMenuContent
				activeOrgId={activeOrg?.id ?? null}
				onOrgSelect={(org) => {
					setOptimisticOrg(org);
				}}
				onSwitchingChange={setSwitchingOrgId}
				organizations={organizations}
				organizationsPending={needsClientFetch && organizationsQuery.isPending}
				switchingOrgId={switchingOrgId}
				switchOrganization={switchOrganization}
			/>
		</DropdownMenu>
	);
}

function SidebarMenuTrigger({
	className,
	activeOrg,
	isLoading,
	isSwitching,
	...props
}: React.ComponentProps<typeof DropdownMenuTrigger> & {
	activeOrg: SidebarOrganization | null;
	isLoading: boolean;
	isSwitching: boolean;
}) {
	const t = useTranslations("modules.shared.sidebarMenu");

	if (isLoading) {
		return <Skeleton className="h-7 w-full" />;
	}

	if (!activeOrg) {
		return (
			<span className="text-destructive text-xs">{t("triggerLoadError")}</span>
		);
	}

	return (
		<DropdownMenuTrigger
			className={cn(
				"flex h-8 w-full items-center justify-center gap-3 rounded-md px-2 py-1.5 pr-2.5 font-medium text-foreground text-sm transition-colors hover:bg-surface-2",
				isSwitching && "opacity-75",
				className,
			)}
			data-slot="app-sidebar-menu-trigger"
			{...props}
		>
			{activeOrg.logo ? (
				<span className="flex size-6 shrink-0 overflow-hidden rounded-xs">
					<Image
						alt={activeOrg.name}
						className="object-cover"
						height={24}
						src={activeOrg.logo}
						width={24}
					/>
				</span>
			) : (
				<span className="flex size-6 shrink-0 items-center justify-center rounded-sm border border-base-300 bg-base-200 font-medium text-base-700 text-xs leading-none">
					{activeOrg.name.charAt(0).toUpperCase()}
				</span>
			)}
			<span className="truncate font-medium">{activeOrg.name}</span>
			{isSwitching ? (
				<Loader2Icon className="ms-auto size-4 shrink-0 animate-spin text-muted-foreground" />
			) : (
				<ChevronDownIcon className="ms-auto size-4 shrink-0 text-muted-foreground" />
			)}
		</DropdownMenuTrigger>
	);
}

function SidebarMenuContent({
	className,
	activeOrgId,
	organizations,
	organizationsPending,
	switchOrganization,
	switchingOrgId,
	onOrgSelect,
	onSwitchingChange,
	...props
}: React.ComponentProps<typeof DropdownMenuContent> & {
	activeOrgId: string | null;
	organizations: SidebarOrganization[];
	organizationsPending: boolean;
	switchOrganization: (organizationId: string) => Promise<boolean>;
	switchingOrgId: string | null;
	onOrgSelect: (org: SidebarOrganization) => void;
	onSwitchingChange: (id: string | null) => void;
}) {
	const t = useTranslations("modules.shared.sidebarMenu");
	const [pending, setPending] = useState<boolean>(false);
	const router = useRouter();
	const queryClient = useQueryClient();

	const handleSignOut = async () => {
		setPending(true);
		const signOutPromise = authClient.signOut();
		toast.promise(signOutPromise, {
			loading: t("signOutLoading"),
			success: t("signOutSuccess"),
			error: t("signOutError"),
		});
		try {
			await signOutPromise;
			router.push(ROUTES.AUTH());
		} finally {
			setPending(false);
		}
	};

	const handleOrgChange = async (org: SidebarOrganization) => {
		if (org.id === activeOrgId || switchingOrgId !== null) return;
		const previousOrg = organizations.find((o) => o.id === activeOrgId) ?? null;
		onSwitchingChange(org.id);
		onOrgSelect(org);
		try {
			const ok = await switchOrganization(org.id);
			if (!ok) {
				if (previousOrg) onOrgSelect(previousOrg);
				toast.error(t("switchError"));
				return;
			}
			// Soft refresh keeps JS/CSS bundles warm while refetching all org-scoped
			// server components and React Query data for the newly active workspace.
			await queryClient.invalidateQueries();
			router.refresh();
		} finally {
			onSwitchingChange(null);
		}
	};

	return (
		<DropdownMenuContent
			align="start"
			className={cn("", className)}
			sideOffset={6}
			{...props}
		>
			<DropdownMenuGroup>
				<DropdownMenuItem
					render={
						<Link href={ROUTES.SETTINGS()}>
							<SettingsIcon />
							<span className="truncate">{t("settings")}</span>
						</Link>
					}
				/>
				<DropdownMenuSub>
					<DropdownMenuSubTrigger>
						<Building2Icon />
						<span className="truncate">{t("yourOrganizations")}</span>
					</DropdownMenuSubTrigger>
					<DropdownMenuPortal>
						<DropdownMenuSubContent>
							<DropdownMenuGroup>
								{organizationsPending ? (
									<DropdownMenuItem disabled>
										<Skeleton className="h-5 w-28" />
									</DropdownMenuItem>
								) : organizations.length === 0 ? (
									<DropdownMenuItem disabled variant="destructive">
										<span>{t("orgsLoadError")}</span>
									</DropdownMenuItem>
								) : (
									organizations.map((org) => {
										const isActive = org.id === activeOrgId;
										const isTargetSwitching = org.id === switchingOrgId;
										return (
											<DropdownMenuItem
												disabled={switchingOrgId !== null}
												key={org.id}
												onClick={() => void handleOrgChange(org)}
											>
												<span className="flex size-6 shrink-0 items-center justify-center rounded-xs bg-surface-2 font-medium text-muted-foreground text-xs leading-none">
													{org.name.charAt(0).toUpperCase()}
												</span>
												<span className="truncate">{org.name}</span>
												{isTargetSwitching ? (
													<Loader2Icon className="ms-auto size-3.5 shrink-0 animate-spin text-muted-foreground" />
												) : isActive ? (
													<CheckIcon className="ms-auto size-3.5 shrink-0 text-primary" />
												) : null}
											</DropdownMenuItem>
										);
									})
								)}
							</DropdownMenuGroup>
						</DropdownMenuSubContent>
					</DropdownMenuPortal>
				</DropdownMenuSub>
			</DropdownMenuGroup>
			<DropdownMenuSeparator />
			<DropdownMenuGroup>
				<SidebarMenuUserButton />
				<DropdownMenuItem
					disabled={pending}
					onClick={handleSignOut}
					variant="destructive"
				>
					<LogOutIcon />
					<span className="truncate">{t("signOut")}</span>
				</DropdownMenuItem>
			</DropdownMenuGroup>
		</DropdownMenuContent>
	);
}

function SidebarMenuUserButton({
	className,
	...props
}: React.ComponentProps<typeof DropdownMenuItem>) {
	const session = authClient.useSession();

	if (session.isPending) {
		return (
			<DropdownMenuItem {...props}>
				<UserIcon />
				<Skeleton className="h-6 w-20" />
			</DropdownMenuItem>
		);
	}

	return (
		<DropdownMenuItem className={cn(className)} {...props}>
			<UserIcon />
			<span className="truncate">{session.data?.user.email}</span>
		</DropdownMenuItem>
	);
}

export { AppSidebarMenu };
