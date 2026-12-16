import { Skeleton } from "@reimbursex/ui";

export default function PreSpendLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading pre-spend requests"
			className="container max-w-page space-y-6 py-8"
			role="status"
		>
			<div className="space-y-2">
				<Skeleton className="h-7 w-64 rounded-md" />
				<Skeleton className="h-4 w-96 rounded-md" />
			</div>
			<div className="rounded-xl border bg-card p-6">
				<div className="grid gap-4 md:grid-cols-2">
					<Skeleton className="h-10 w-full rounded-md" />
					<Skeleton className="h-10 w-full rounded-md" />
					<Skeleton className="h-24 w-full rounded-md md:col-span-2" />
				</div>
			</div>
			<div className="space-y-3">
				<Skeleton className="h-20 w-full rounded-lg" />
				<Skeleton className="h-20 w-full rounded-lg" />
				<Skeleton className="h-20 w-full rounded-lg" />
			</div>
		</div>
	);
}
