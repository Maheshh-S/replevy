import type { Messages } from "@replevy/i18n";

declare module "next-intl" {
	interface AppConfig {
		Messages: Messages;
	}
}
