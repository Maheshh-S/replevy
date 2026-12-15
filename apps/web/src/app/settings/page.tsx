import type { Metadata } from "next";
import { SettingsContent } from "@/modules/settings";

export const metadata: Metadata = {
	title: "Settings",
};

export default async function ServerPage() {
	return <SettingsContent />;
}
