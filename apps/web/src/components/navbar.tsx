import { SidebarTrigger } from "@reimbursex/ui";
import { cn } from "@/lib/utils";

function Navbar({
	className,
	children,
	...props
}: React.ComponentProps<"nav">) {
	return (
		<nav
			className={cn("h-11 border-base-200 border-b", className)}
			data-slot="navbar"
			{...props}
		>
			<div
				className="flex h-full w-full items-center justify-start gap-2 px-4 sm:px-8"
				data-container
			>
				<SidebarTrigger className="shrink-0 md:hidden" />
				{children}
			</div>
		</nav>
	);
}

export { Navbar };
