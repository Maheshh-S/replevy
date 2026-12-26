import { Skeleton } from "@reimbursex/ui";

export default function DashboardLoading() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading dashboard"
			className="fade-in animate-in duration-150"
			role="status"
		>
			<div className="h-11 border-base-200 border-b" />
			<div className="py-12">
				<section className="container">
					<Skeleton className="h-8 w-44 rounded-md" />
					<Skeleton className="mt-2 h-4 w-24 rounded-md" />
					<div className="mt-8 grid gap-8 lg:grid-cols-3">
						<Skeleton className="h-56 rounded-xl lg:col-span-2" />
						<div className="flex flex-col gap-4 pt-2">
							<Skeleton className="h-24 rounded-xl" />
							<Skeleton className="h-24 rounded-xl" />
						</div>
					</div>
				</section>
				<section className="container mt-12 grid gap-6 lg:grid-cols-2">
					<Skeleton className="h-52 rounded-xl" />
					<Skeleton className="h-52 rounded-xl" />
				</section>
				<section className="container mt-20 space-y-3">
					<Skeleton className="h-6 w-40 rounded-md" />
					<Skeleton className="h-44 w-full rounded-xl" />
				</section>
			</div>
		</div>
	);
}
