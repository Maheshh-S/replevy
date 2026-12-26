"use client";

import { GlobeIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useRef, useState } from "react";
import { triggerRadialReveal } from "@/components/motion";
import { cn } from "@/lib/utils";

const LOCALE_LABELS: Record<string, string> = {
	en: "EN",
	hi: "HI",
	de: "DE",
	es: "ES",
	fr: "FR",
	ja: "JA",
	ar: "AR",
};

const LOCALE_NAMES: Record<string, string> = {
	en: "English",
	hi: "हिन्दी",
	de: "Deutsch",
	es: "Español",
	fr: "Français",
	ja: "日本語",
	ar: "العربية",
};

export function LocaleSwitcher({
	className,
	tone = "default",
}: {
	className?: string;
	/** Additive (DESIGN-DIRECTION-v2): dark chrome for the Obsidian landing nav. */
	tone?: "default" | "on-dark";
}) {
	const locale = useLocale();
	const router = useRouter();
	const [saving, setSaving] = useState(false);
	const clickCoords = useRef<{ clientX: number; clientY: number } | null>(null);

	async function handleChange(nextLocale: string) {
		if (nextLocale === locale || saving) return;
		setSaving(true);
		try {
			await fetch("/api/locale", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ locale: nextLocale }),
			});
			triggerRadialReveal(clickCoords.current, () => {
				router.refresh();
			});
		} finally {
			setSaving(false);
		}
	}

	return (
		<label
			className={cn(
				"inline-flex items-center gap-1 rounded-inputs border px-2 py-1 text-xs",
				tone === "on-dark"
					? "border-white/25 bg-white/10 text-cloud"
					: "border-sand-wash bg-primary/[0.05]",
				className,
			)}
			onPointerDown={(e) => {
				clickCoords.current = { clientX: e.clientX, clientY: e.clientY };
			}}
			title="Switch language"
		>
			<GlobeIcon
				className={`size-3.5 ${tone === "on-dark" ? "text-silver" : "text-muted-foreground"}`}
			/>
			<select
				aria-label="Language"
				className="whitespace-nowrap bg-transparent font-medium text-xs outline-none"
				disabled={saving}
				onChange={(e) => void handleChange(e.target.value)}
				value={locale}
			>
				{Object.entries(LOCALE_LABELS).map(([code, short]) => (
					<option key={code} value={code}>
						{short} · {LOCALE_NAMES[code]}
					</option>
				))}
			</select>
		</label>
	);
}
