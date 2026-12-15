import { Skeleton } from "@reimbursex/ui";

export default function SettingsLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading settings"
			className="mx-auto max-w-5xl space-y-6 py-8"
			role="status"
		>
			<div className="space-y-2">
				<Skeleton className="h-7 w-48 rounded-md" />
				<Skeleton className="h-4 w-80 rounded-md" />
			</div>
			<div className="flex gap-2">
				<Skeleton className="h-9 w-28 rounded-full" />
				<Skeleton className="h-9 w-28 rounded-full" />
				<Skeleton className="h-9 w-28 rounded-full" />
			</div>
			<div className="rounded-xl border bg-card p-6">
				<div className="space-y-4">
					<Skeleton className="h-5 w-40" />
					<Skeleton className="h-10 w-full rounded-md" />
					<Skeleton className="h-10 w-full rounded-md" />
					<Skeleton className="h-10 w-2/3 rounded-md" />
				</div>
			</div>
		</div>
	);
}
