import {
	Body,
	Button,
	Container,
	Head,
	Hr,
	Html,
	Img,
	Preview,
	Section,
	Tailwind,
	Text,
} from "@react-email/components";
import { createAppTranslator } from "@replevy/i18n";
import type { ReactNode } from "react";

interface EmailLayoutProps {
	/** The line a mail client shows beside the subject. */
	preview: string;
	logoUrl: string;
	heading: ReactNode;
	/** Why the recipient is getting this mail, in small print below the line. */
	footer: ReactNode;
	/** What this mail says: its paragraphs and its call to action. */
	children: ReactNode;
}

/**
 * Shared layout for all Replevy transactional emails.
 */
export function EmailLayout({
	preview,
	logoUrl,
	heading,
	footer,
	children,
}: EmailLayoutProps) {
	const tShared = createAppTranslator({ namespace: "emails.shared" });

	return (
		<Html>
			<Head />
			<Tailwind config={{}}>
				<Body
					className="py-8 font-sans"
					style={{ backgroundColor: "#FAF8F7", color: "#360802" }}
				>
					<Preview>{preview}</Preview>
					<Container
						className="mx-auto max-w-lg rounded-2xl bg-white px-8 py-8"
						style={{ border: "1px solid #E7DCDB" }}
					>
						<Img
							alt="Replevy"
							height="32"
							src={logoUrl}
							style={{ display: "block", height: "32px", width: "auto" }}
						/>
						<Text
							className="mt-8 mb-4 font-semibold text-2xl"
							style={{ color: "#360802", letterSpacing: "-0.02em" }}
						>
							{heading}
						</Text>
						<Section>
							{children}
							<Text className="mt-6 text-sm" style={{ color: "#6E4A45" }}>
								{tShared.rich("supportPrompt", {
									email: (chunks) => (
										<Button
											href="mailto:contact@maheshs.site"
											style={{ color: "#F73B20", textDecoration: "underline" }}
										>
											{chunks}
										</Button>
									),
								})}
							</Text>
							<Text className="mt-4 text-sm" style={{ color: "#360802" }}>
								{tShared("regards")}
								<br />
								<strong>{tShared("team")}</strong>
							</Text>
							<Hr className="my-6" style={{ borderColor: "#E7DCDB" }} />
							<Text className="text-xs leading-relaxed" style={{ color: "#8C6D68" }}>
								{footer}
							</Text>
						</Section>
					</Container>
				</Body>
			</Tailwind>
		</Html>
	);
}
