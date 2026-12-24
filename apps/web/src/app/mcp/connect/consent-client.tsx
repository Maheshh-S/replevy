"use client";

import { Button } from "@reimbursex/ui";
import { CheckCircle2Icon, Loader2Icon, ShieldCheckIcon } from "lucide-react";
import { useRef, useState } from "react";
import { fireParticleBurst } from "@/components/motion";

interface WorkspaceOption {
	id: string;
	name: string;
	role: string;
}

interface McpConnectConsentClientProps {
	pairCode: string;
	userName: string;
	userEmail: string;
	workspaces: WorkspaceOption[];
	defaultWorkspaceId: string;
}

export function McpConnectConsentClient({
	pairCode,
	userName,
	userEmail,
	workspaces,
	defaultWorkspaceId,
}: McpConnectConsentClientProps) {
	const [selectedOrgId, setSelectedOrgId] = useState(defaultWorkspaceId);
	const [submitting, setSubmitting] = useState(false);
	const [authorizedOrg, setAuthorizedOrg] = useState<string | null>(null);
	const [error, setError] = useState<string | null>(null);
	const actionWrapRef = useRef<HTMLDivElement>(null);

	async function handleApprove() {
		setSubmitting(true);
		setError(null);
		try {
			const res = await fetch("/api/mcp/connect/approve", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					pairCode,
					organizationId: selectedOrgId,
				}),
			});
			const data = (await res.json()) as {
				ok?: boolean;
				organizationName?: string;
				error?: string;
			};
			if (!res.ok || !data.ok) {
				setError(data.error ?? "Failed to authorize connection.");
				return;
			}
			fireParticleBurst(actionWrapRef.current);
			setAuthorizedOrg(data.organizationName ?? "your workspace");
		} catch {
			setError("Network error while authorizing. Please try again.");
		} finally {
			setSubmitting(false);
		}
	}

	if (authorizedOrg) {
		return (
			<div className="space-y-4 text-center">
				<div className="mx-auto flex size-12 items-center justify-center rounded-full bg-status-accepted/10 text-status-accepted">
					<CheckCircle2Icon className="size-6" />
				</div>
				<div className="space-y-1">
					<h2 className="font-medium text-lg">AI Agent Connected</h2>
					<p className="text-muted-foreground text-sm">
						Authorized access to <strong>{authorizedOrg}</strong> for{" "}
						<span className="font-mono">{userEmail}</span>.
					</p>
				</div>
				<p className="rounded-lg border bg-muted/40 px-3 py-2 text-muted-foreground text-xs">
					You can close this tab and return to your AI agent (Claude, Cursor,
					ChatGPT, Antigravity, or CLI) — it will receive your encrypted session
					automatically.
				</p>
			</div>
		);
	}

	return (
		<div className="space-y-5" ref={actionWrapRef}>
			<div className="space-y-2 rounded-lg border bg-muted/30 p-3.5 text-sm">
				<div className="flex items-center justify-between">
					<span className="text-muted-foreground text-xs">Signed in as</span>
					<span className="font-medium text-xs">{userName}</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-muted-foreground text-xs">Account</span>
					<span className="font-mono text-xs">{userEmail}</span>
				</div>
				<div className="flex items-center justify-between">
					<span className="text-muted-foreground text-xs">Pairing Code</span>
					<span className="rounded-inputs bg-primary/10 px-2 py-0.5 font-medium font-mono text-primary text-xs">
						{pairCode}
					</span>
				</div>
			</div>

			<div className="space-y-2">
				<label
					className="block font-medium text-muted-foreground text-xs"
					htmlFor="mcp-workspace-select"
				>
					Workspace to authorize
				</label>
				<select
					className="h-10 w-full rounded-inputs border border-sand-wash bg-primary/[0.05] px-3 text-foreground text-sm"
					id="mcp-workspace-select"
					onChange={(e) => setSelectedOrgId(e.target.value)}
					value={selectedOrgId}
				>
					{workspaces.map((ws) => (
						<option key={ws.id} value={ws.id}>
							{ws.name} ({ws.role})
						</option>
					))}
				</select>
			</div>

			<div className="space-y-1.5 rounded-lg border p-3 text-muted-foreground text-xs">
				<div className="flex items-center gap-1.5 font-medium text-foreground">
					<ShieldCheckIcon className="size-3.5 text-primary" />
					<span>Granted MCP Capabilities (13 Tools)</span>
				</div>
				<p>
					Read &amp; create expense reports, attach expenses, submit claims, check
					cost center budgets, request pre-spend approvals, and view workspace spend
					analytics. No secrets are pasted into chat.
				</p>
			</div>

			{error && (
				<p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-destructive text-xs">
					{error}
				</p>
			)}

			<Button
				className="w-full"
				disabled={submitting}
				onClick={handleApprove}
				type="button"
			>
				{submitting ? (
					<>
						<Loader2Icon className="me-2 size-4 animate-spin" />
						Authorizing...
					</>
				) : (
					"Authorize & Connect AI Agent"
				)}
			</Button>
		</div>
	);
}
