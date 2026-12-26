import { Skeleton } from "@reimbursex/ui";

export default function ReportDetailLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading report details"
			className="fade-in container max-w-5xl animate-in space-y-6 py-8 duration-150"
			role="status"
		>
			<div className="flex flex-wrap items-center justify-between gap-4">
				<div className="space-y-2">
					<Skeleton className="h-8 w-64 rounded-md" />
					<Skeleton className="h-4 w-44 rounded-md" />
				</div>
				<div className="flex gap-2">
					<Skeleton className="h-9 w-24 rounded-md" />
					<Skeleton className="h-9 w-28 rounded-md" />
				</div>
			</div>
			<Skeleton className="h-32 w-full rounded-xl" />
			<Skeleton className="h-64 w-full rounded-xl" />
		</div>
	);
}
