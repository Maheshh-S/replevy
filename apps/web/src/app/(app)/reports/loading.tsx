import { Skeleton } from "@reimbursex/ui";

export default function ReportsLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading reports"
			className="container max-w-page space-y-6 py-8"
			role="status"
		>
			<div className="flex items-center justify-between">
				<div className="space-y-2">
					<Skeleton className="h-7 w-56 rounded-md" />
					<Skeleton className="h-4 w-72 rounded-md" />
				</div>
				<Skeleton className="h-9 w-36 rounded-md" />
			</div>
			<Skeleton className="h-10 w-full rounded-md" />
			<div className="rounded-xl border bg-card p-4">
				<div className="space-y-3">
					<Skeleton className="h-11 w-full rounded-lg" />
					<Skeleton className="h-11 w-full rounded-lg" />
					<Skeleton className="h-11 w-full rounded-lg" />
					<Skeleton className="h-11 w-full rounded-lg" />
					<Skeleton className="h-11 w-full rounded-lg" />
				</div>
			</div>
			<Skeleton className="h-10 w-full rounded-md" />
		</div>
	);
}
