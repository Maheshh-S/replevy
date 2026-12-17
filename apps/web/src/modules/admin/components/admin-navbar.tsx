import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@reimbursex/ui";
import { useTranslations } from "next-intl";
import { Navbar } from "@/components/navbar";
import { cn } from "@/lib/utils";

function AdminNavbar({
	className,
	...props
}: React.ComponentProps<typeof Navbar>) {
	const t = useTranslations("modules.admin.navbar");

	return (
		<Navbar className={cn(className)} data-slot="admin-navbar" {...props}>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>{t("breadcrumb")}</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{t("breadcrumbReports")}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>
		</Navbar>
	);
}

export { AdminNavbar };
