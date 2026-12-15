import { getTranslations } from "next-intl/server";

/**
 * The first focusable element on every page. Invisible until it takes focus,
 * then jumps past the chrome to the page's `<main id="main">`.
 */
async function SkipLink() {
	const t = await getTranslations("common");

	return (
		<a
			className="sr-only focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-50 focus:rounded focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:ring-2 focus:ring-ring"
			href="#main"
		>
			{t("skipToContent")}
		</a>
	);
}

export { SkipLink };
