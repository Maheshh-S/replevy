import type { Metadata } from "next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, getCurrentSession } from "@/server/better-auth";

export const metadata: Metadata = {
	title: "Platform admin",
};

export default async function ServerLayout(
	props: LayoutProps<"/settings/admin">,
) {
	const { children } = props;

	const session = await getCurrentSession();

	if (!session?.user) {
		redirect("/auth");
	}

	const hasPermission = await auth.api.userHasPermission({
		headers: await headers(),
		body: {
			userId: session.user.id,
			permissions: {
				app: ["update"],
			},
		},
	});

	if (!hasPermission.success) {
		redirect("/");
	}

	return children;
}
