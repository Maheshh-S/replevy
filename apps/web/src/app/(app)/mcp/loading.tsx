import { Skeleton } from "@reimbursex/ui";

export default function McpLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading AI integration"
			className="fade-in container max-w-4xl animate-in space-y-6 py-10 duration-150"
			role="status"
		>
			<div className="space-y-2">
				<Skeleton className="h-8 w-64 rounded-md" />
				<Skeleton className="h-4 w-96 max-w-full rounded-md" />
			</div>
			<div className="grid gap-4 sm:grid-cols-2">
				<Skeleton className="h-36 rounded-xl" />
				<Skeleton className="h-36 rounded-xl" />
			</div>
			<Skeleton className="h-64 w-full rounded-xl" />
		</div>
	);
}
