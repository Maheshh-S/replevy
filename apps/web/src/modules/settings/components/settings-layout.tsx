"use client";

import {
	Button,
	Sheet,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from "@reimbursex/ui";
import { ChevronLeftIcon, MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SaveBar } from "@/components/save-bar";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { SettingsSidebar } from "./sidebar";

function SettingsLayout({
	className,
	children,
	...props
}: React.ComponentProps<"div">) {
	const [mobileOpen, setMobileOpen] = useState(false);
	const pathname = usePathname();

	// Close the mobile drawer whenever the user navigates to a settings subpage.
	// biome-ignore lint/correctness/useExhaustiveDependencies: close drawer on route change
	useEffect(() => {
		setMobileOpen(false);
	}, [pathname]);

	return (
		<div className={cn("flex", className)} data-slot="settings-layout" {...props}>
			<SettingsSidebar className="hidden md:block" />
			<div className="h-svh min-w-0 flex-1 overflow-y-auto">
				<div className="flex h-12 items-center justify-between border-base-200 border-b px-4 md:hidden">
					<Link
						className="inline-flex items-center gap-1.5 font-medium text-base-600 text-sm"
						href={ROUTES.USER_DASHBOARD()}
					>
						<ChevronLeftIcon className="size-4" />
						Dashboard
					</Link>
					<Sheet onOpenChange={setMobileOpen} open={mobileOpen}>
						<SheetTrigger
							render={
								<Button aria-label="Open settings menu" size="sm" variant="outline">
									<MenuIcon className="size-4" />
									Menu
								</Button>
							}
						/>
						<SheetContent className="w-72 p-0" side="left">
							<SheetTitle className="sr-only">Settings navigation</SheetTitle>
							<SettingsSidebar className="h-full w-full border-r-0" />
						</SheetContent>
					</Sheet>
				</div>
				{children}
			</div>
			<SaveBar />
		</div>
	);
}

export { SettingsLayout };
