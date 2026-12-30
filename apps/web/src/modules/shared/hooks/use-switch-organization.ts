"use client";

import { useCallback, useRef } from "react";
import { authClient } from "@/server/better-auth/client";
import { api } from "@/trpc/react";

/**
 * Makes another of the person's organizations the one they are working in.
 *
 * Better Auth's `setActive` moves the session (and authorizes the switch).
 * Remembering the choice on the user row runs non-blocking in the background
 * so switching organizations feels instant instead of waiting on a second
 * sequential database roundtrip.
 */
export function useSwitchOrganization() {
	const rememberOrganization = api.user.setLastActiveOrganization.useMutation();
	const switching = useRef(false);

	return useCallback(
		async (organizationId: string): Promise<boolean> => {
			if (switching.current) return false;
			switching.current = true;

			try {
				const { error } = await authClient.organization.setActive({
					organizationId,
				});

				if (error) {
					return false;
				}

				// Fire-and-forget: remembering the last active org only affects the
				// next login and must not block switching right now.
				void rememberOrganization.mutateAsync({ organizationId }).catch(() => {});

				return true;
			} catch {
				return false;
			} finally {
				switching.current = false;
			}
		},
		[rememberOrganization],
	);
}
