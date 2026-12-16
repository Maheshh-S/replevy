import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import ReplevyLogo from "public/assets/replevy-logo.svg";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface LegalDocumentPageProps {
	document: {
		title: string;
		version: string;
		summary: string;
		content: string;
	};
}

function LegalDocumentPage({ document }: LegalDocumentPageProps) {
	const t = useTranslations("modules.legal");

	return (
		<main className="min-h-svh bg-stone-50" id="main">
			<div className="mx-auto w-full max-w-5xl md:px-8">
				<div className="flex flex-col gap-8 border-border border-x px-6 py-12 md:px-12">
					<div className="flex shrink-0 flex-wrap items-center justify-between gap-4">
						<Link href="/">
							<Image alt="Replevy Logo" className="h-5 w-fit" src={ReplevyLogo} />
						</Link>
					</div>
					<article className="w-full max-w-3xl">
						<h1 className="font-semibold text-2xl text-foreground">
							{document.title}
						</h1>
						<p className="mt-1 text-muted-foreground text-sm">
							{t("document.version", { version: document.version })}
						</p>
						<p className="mt-3 text-muted-foreground">{document.summary}</p>
						<div className="mt-8 text-foreground text-sm leading-6">
							<ReactMarkdown
								components={{
									h1: ({ ...props }) => (
										<h2
											{...props}
											className="mt-6 font-semibold text-foreground text-lg first:mt-0"
										/>
									),
									h2: ({ ...props }) => (
										<h3
											{...props}
											className="mt-6 font-semibold text-base text-foreground first:mt-0"
										/>
									),
									h3: ({ ...props }) => (
										<h4
											{...props}
											className="mt-5 font-medium text-base text-foreground first:mt-0"
										/>
									),
									p: ({ ...props }) => <p {...props} className="mt-4 first:mt-0" />,
									ul: ({ ...props }) => (
										<ul {...props} className="ms-6 mt-4 list-disc space-y-2 first:mt-0" />
									),
									ol: ({ ...props }) => (
										<ol
											{...props}
											className="ms-6 mt-4 list-decimal space-y-2 first:mt-0"
										/>
									),
									li: ({ ...props }) => <li {...props} className="pl-1" />,
									strong: ({ ...props }) => (
										<strong {...props} className="font-semibold text-foreground" />
									),
									a: ({ ...props }) => (
										<a
											{...props}
											className="font-medium text-blue-700 underline underline-offset-4"
										/>
									),
								}}
								remarkPlugins={[remarkGfm]}
							>
								{document.content}
							</ReactMarkdown>
						</div>
					</article>
					<div className="flex flex-wrap justify-end gap-6">
						<div className="flex gap-4">
							<Link
								className="font-medium text-foreground text-xs transition-colors hover:text-primary"
								href={"/legal/privacy-policy"}
							>
								{t("footer.privacyPolicy")}
							</Link>
							<Link
								className="font-medium text-foreground text-xs transition-colors hover:text-primary"
								href={"/legal/terms-and-conditions"}
							>
								{t("footer.termsAndConditions")}
							</Link>
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}

export { LegalDocumentPage };
