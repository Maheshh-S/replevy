import { Skeleton } from "@reimbursex/ui";

export default function AdminReportingLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading analytics"
			className="fade-in container max-w-page animate-in space-y-6 py-8 duration-150"
			role="status"
		>
			<div className="flex flex-wrap items-center justify-between gap-4">
				<Skeleton className="h-8 w-52 rounded-md" />
				<Skeleton className="h-9 w-48 rounded-md" />
			</div>
			<div className="grid gap-6 lg:grid-cols-2">
				<Skeleton className="h-64 rounded-xl" />
				<Skeleton className="h-64 rounded-xl" />
			</div>
			<Skeleton className="h-72 w-full rounded-xl" />
		</div>
	);
}
