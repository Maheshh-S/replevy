import { FileXIcon } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function NotFound() {
	const t = await getTranslations("notFound");

	return (
		<>
			{/* Next.js cannot export metadata from not-found.tsx, so the title is
			    declared as an element: React 19 hoists it into <head>. */}
			<title>Page not found | ReimburseX</title>
			<main
				className="flex min-h-svh items-center justify-center bg-background px-6 py-16"
				id="main"
			>
				<div className="w-full max-w-md rounded-xl border bg-card p-8 text-center">
					<span className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary">
						<FileXIcon aria-hidden="true" className="size-6 text-muted-foreground" />
					</span>
					<h1 className="mt-4 font-medium text-base">{t("title")}</h1>
					<p className="mt-1 text-muted-foreground text-sm">{t("description")}</p>
					<Link
						className="mt-5 inline-block text-sm underline underline-offset-4"
						href="/"
					>
						{t("action")}
					</Link>
				</div>
			</main>
		</>
	);
}
