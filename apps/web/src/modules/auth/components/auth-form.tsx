"use client";

import { Button, Field, FieldContent, FieldError, Input } from "@reimbursex/ui";
import { useForm } from "@tanstack/react-form";
import { ArrowRightIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { LiveFieldFeedback } from "@/components/motion";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { authClient } from "@/server/better-auth/client";

const MAGIC_LINK_FORM_ID = "auth-magic-link-form";
const EMAIL_PASSWORD_FORM_ID = "auth-email-password-form";

const magicLinkSchema = z.object({
	email: z.email(),
});

const emailPasswordSchema = z.object({
	name: z.string(),
	email: z.string().email(),
	password: z.string().min(8),
});

export function AuthForm({ className, ...props }: React.ComponentProps<"div">) {
	const router = useRouter();
	const t = useTranslations("modules.auth.form");
	const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");

	const magicLinkForm = useForm({
		defaultValues: { email: "" },
		validators: {
			onSubmit: magicLinkSchema,
		},
		onSubmit: async ({ value }) => {
			const email = value.email.trim().toLowerCase();

			const res = await authClient.signIn.magicLink({
				email,
				callbackURL: ROUTES.USER_DASHBOARD(),
				newUserCallbackURL: ROUTES.ONBOARDING(),
				errorCallbackURL: ROUTES.AUTH(),
			});

			if (res.error) {
				toast.error(t("magicLinkError"), { description: res.error.message });
				return;
			}

			router.push(ROUTES.AUTH_MAGIC_LINK_SENT(email));
		},
	});

	const emailPasswordForm = useForm({
		defaultValues: {
			name: "",
			email: "",
			password: "",
		},
		validators: { onSubmit: emailPasswordSchema },
		onSubmit: async ({ value }) => {
			const email = value.email.trim().toLowerCase();

			if (authMode === "signup") {
				const displayName = value.name.trim() || email.split("@")[0] || "User";
				const res = await authClient.signUp.email({
					name: displayName,
					email,
					password: value.password,
					callbackURL: ROUTES.ONBOARDING(),
				});

				if (res.error) {
					toast.error(res.error.message ?? t("signUpError"));
					return;
				}

				toast.success("Account created! Welcome to ReimburseX.");
				router.push(ROUTES.ONBOARDING());
				return;
			}

			const res = await authClient.signIn.email({
				email,
				password: value.password,
			});

			if (res.error) {
				toast.error(res.error.message ?? t("signInError"));
				return;
			}

			router.push(ROUTES.USER_DASHBOARD());
		},
	});

	const switchMode = (mode: "signin" | "signup") => {
		setAuthMode(mode);
		if (mode === "signup") {
			emailPasswordForm.setFieldValue("email", "");
			emailPasswordForm.setFieldValue("password", "");
		} else {
			emailPasswordForm.setFieldValue("email", "");
			emailPasswordForm.setFieldValue("password", "");
		}
	};

	return (
		<div className={cn("flex flex-col gap-5", className)} {...props}>
			{/* ── Email/Password (panel chrome lives in AuthContent, v2b §9.3) ── */}
			<div>
				<div className="mb-3 grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
					<button
						className={cn(
							"h-10 rounded-md font-medium text-xs transition-colors",
							authMode === "signin"
								? "bg-card text-foreground"
								: "text-muted-foreground hover:text-foreground",
						)}
						onClick={() => switchMode("signin")}
						type="button"
					>
						Sign In{" "}
					</button>
					<button
						className={cn(
							"h-10 rounded-md font-medium text-xs transition-colors",
							authMode === "signup"
								? "bg-card text-foreground"
								: "text-muted-foreground hover:text-foreground",
						)}
						onClick={() => switchMode("signup")}
						type="button"
					>
						Create Account
					</button>
				</div>

				<form
					className="flex flex-col gap-2.5"
					id={EMAIL_PASSWORD_FORM_ID}
					onSubmit={(e) => {
						e.preventDefault();
						emailPasswordForm.handleSubmit();
					}}
				>
					{authMode === "signup" && (
						<emailPasswordForm.Field name="name">
							{({ state, ...field }) => (
								<div>
									<label
										className="mb-1.5 block font-medium text-foreground text-sm"
										htmlFor={field.name}
									>
										Full name
									</label>
									<Input
										autoComplete="name"
										className="h-12 rounded-[6px] bg-secondary focus-visible:ring-2"
										id={field.name}
										name={field.name}
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="Full Name (e.g. Aarav Sharma)"
										type="text"
										value={state.value}
									/>
								</div>
							)}
						</emailPasswordForm.Field>
					)}

					<emailPasswordForm.Field name="email">
						{({ state, ...field }) => (
							<div>
								<label
									className="mb-1.5 block font-medium text-foreground text-sm"
									htmlFor={field.name}
								>
									{t("emailLabel")}
								</label>
								<Input
									autoComplete="email"
									className="h-12 rounded-[6px] bg-secondary focus-visible:ring-2"
									id={field.name}
									name={field.name}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									placeholder="you@example.com"
									type="email"
									value={state.value}
								/>
							</div>
						)}
					</emailPasswordForm.Field>

					<emailPasswordForm.Field name="password">
						{({ state, ...field }) => (
							<div>
								<label
									className="mb-1.5 block font-medium text-foreground text-sm"
									htmlFor={field.name}
								>
									Password
								</label>
								<Input
									autoComplete={
										authMode === "signup" ? "new-password" : "current-password"
									}
									className="h-12"
									id={field.name}
									name={field.name}
									onBlur={field.handleBlur}
									onChange={(e) => field.handleChange(e.target.value)}
									placeholder="Password (min. 8 characters)"
									type="password"
									value={state.value}
								/>
								<LiveFieldFeedback
									rules={[
										{
											id: "len",
											label: "8+ characters",
											met: state.value.length >= 8,
										},
										{
											id: "case",
											label: "Upper & lowercase",
											met: /[a-z]/.test(state.value) && /[A-Z]/.test(state.value),
										},
										{
											id: "num",
											label: "Number",
											met: /\d/.test(state.value),
										},
									]}
									visible={authMode === "signup" || state.value.length > 0}
								/>
							</div>
						)}
					</emailPasswordForm.Field>

					<emailPasswordForm.Subscribe
						selector={(state) => ({ isSubmitting: state.isSubmitting })}
					>
						{({ isSubmitting }) => (
							<Button
								className="mt-1 h-12 w-full"
								disabled={isSubmitting}
								form={EMAIL_PASSWORD_FORM_ID}
								size="lg"
								type="submit"
							>
								{isSubmitting
									? authMode === "signup"
										? "Creating account…"
										: "Signing in…"
									: authMode === "signup"
										? "Create account"
										: "Sign in"}
								<ArrowRightIcon className="ms-1.5 size-4" />
							</Button>
						)}
					</emailPasswordForm.Subscribe>
				</form>
			</div>

			{/* ── Divider ────────────────────────────────────────────── */}
			<div className="flex items-center justify-center gap-2">
				<div className="h-px grow bg-border" />
				<span className="shrink-0 text-[13px] text-muted-foreground">
					or sign in with magic link
				</span>
				<div className="h-px grow bg-border" />
			</div>

			{/* ── Magic-link form (via Resend) ───────────────────────── */}
			<form
				className="flex flex-col gap-3"
				id={MAGIC_LINK_FORM_ID}
				onSubmit={(e) => {
					e.preventDefault();
					magicLinkForm.handleSubmit();
				}}
			>
				<magicLinkForm.Field name={"email"}>
					{({ state, ...field }) => {
						const isInvalid = !state.meta.isValid && state.meta.isTouched;

						return (
							<Field data-invalid={isInvalid}>
								<FieldContent>
									<Input
										aria-invalid={isInvalid}
										aria-label={t("emailLabel")}
										autoComplete="email"
										className="h-12 rounded-[6px] bg-secondary focus-visible:ring-2"
										id={`magic-${field.name}`}
										name={field.name}
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="Enter your email for a sign-in link"
										type="email"
										value={state.value}
									/>
									{isInvalid && <FieldError>{t("emailRequired")}</FieldError>}
								</FieldContent>
							</Field>
						);
					}}
				</magicLinkForm.Field>

				<magicLinkForm.Subscribe
					selector={(state) => ({
						isSubmitting: state.isSubmitting,
						isDefaultValue: state.isDefaultValue,
					})}
				>
					{({ isSubmitting, isDefaultValue }) => (
						<button
							className="w-fit self-start font-medium text-foreground text-sm underline underline-offset-4 transition-colors hover:text-muted-foreground disabled:opacity-50"
							disabled={isSubmitting || isDefaultValue}
							form={MAGIC_LINK_FORM_ID}
							type="submit"
						>
							{isSubmitting ? "Sending link…" : t("continueWithEmail")}
						</button>
					)}
				</magicLinkForm.Subscribe>
			</form>
		</div>
	);
}
