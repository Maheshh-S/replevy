"use client";

import {
	Button,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
	Textarea,
} from "@reimbursex/ui";
import { MessageSquarePlusIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getPublicRuntimeEnv } from "@/lib/runtime-env/public";

export function BetaFeedbackButton() {
	const t = useTranslations("modules.shared.betaFeedback");
	const pathname = usePathname();
	const [enabled, setEnabled] = useState(false);
	const [open, setOpen] = useState(false);
	const [message, setMessage] = useState("");
	const [sending, setSending] = useState(false);

	useEffect(() => {
		setEnabled(getPublicRuntimeEnv().demoMode);
	}, []);

	if (!enabled) return null;

	async function handleSubmit(e: React.FormEvent) {
		e.preventDefault();
		if (message.trim().length < 5) {
			toast.error(t("minLength"));
			return;
		}
		setSending(true);
		try {
			const res = await fetch("/api/feedback", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ message: message.trim(), page: pathname }),
			});
			if (!res.ok) throw new Error("Failed");
			toast.success(t("sent"));
			setMessage("");
			setOpen(false);
		} catch {
			toast.error(t("error"));
		} finally {
			setSending(false);
		}
	}

	return (
		<Dialog onOpenChange={setOpen} open={open}>
			<DialogTrigger
				render={
					<Button
						aria-label={t("triggerAria")}
						className="rounded-full"
						size="icon-lg"
						variant="ghost"
					>
						<MessageSquarePlusIcon />
					</Button>
				}
			/>
			<DialogContent className="sm:max-w-md">
				<DialogHeader>
					<DialogTitle>{t("title")}</DialogTitle>
					<DialogDescription>{t("description")}</DialogDescription>
				</DialogHeader>
				<form className="space-y-4 px-6 pb-5" onSubmit={handleSubmit}>
					<Textarea
						onChange={(e) => setMessage(e.target.value)}
						placeholder={t("placeholder")}
						rows={4}
						value={message}
					/>
					<DialogFooter>
						<Button disabled={sending} size="sm" type="submit">
							{sending ? t("sending") : t("submit")}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
}
