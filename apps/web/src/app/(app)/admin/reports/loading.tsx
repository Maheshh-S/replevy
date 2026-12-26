import { Skeleton } from "@reimbursex/ui";

export default function AdminReportsLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading review queue"
			className="fade-in container max-w-page animate-in space-y-6 py-8 duration-150"
			role="status"
		>
			<div className="flex flex-wrap items-center justify-between gap-4">
				<Skeleton className="h-8 w-48 rounded-md" />
				<Skeleton className="h-9 w-64 rounded-md" />
			</div>
			<div className="space-y-3 rounded-xl border bg-card p-4">
				<Skeleton className="h-10 w-full rounded-md" />
				<Skeleton className="h-12 w-full rounded-md" />
				<Skeleton className="h-12 w-full rounded-md" />
				<Skeleton className="h-12 w-full rounded-md" />
			</div>
		</div>
	);
}
