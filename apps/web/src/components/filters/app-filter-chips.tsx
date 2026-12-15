"use client";

import { FilterChipBuilder } from "@reimbursex/ui";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type FilterValues = {
	status: string[];
	costUnit: string[];
	owner?: string | null;
	from: string;
	to: string;
};

export type FilterChipOption = { label: string; value: string };

export type AppFilterChipsProps = {
	values: FilterValues;
	onPatch: (patch: Partial<FilterValues>) => void;
	statusOptions: FilterChipOption[];
	costUnitOptions: FilterChipOption[];
	/** Admin-only field; omit to hide the Owner editor entirely. */
	ownerOptions?: FilterChipOption[];
	/** Formats a date-range chip suffix, e.g. "12.10. – 20.10.2026". */
	formatDateRange: (from: string, to: string) => string;
	className?: string;
};

/**
 * AppFilterChips — pattern 2 + 3 wired: a FilterChipBuilder strip whose
 * chips are the single source of filter truth (the URL, patched by the
 * caller), plus per-field value editors. AND-only: every chip is an
 * independent constraint. Sentence case; the × button's accessible name
 * comes from FilterChipBuilder's translated removeAnnouncement.
 */
export function AppFilterChips({
	values,
	onPatch,
	statusOptions,
	costUnitOptions,
	ownerOptions,
	formatDateRange,
	className,
}: AppFilterChipsProps) {
	const t = useTranslations("modules.filters");
	const [editing, setEditing] = useState<
		"status" | "costUnit" | "owner" | "createdAt" | null
	>(null);
	const [draftFrom, setDraftFrom] = useState(values.from);
	const [draftTo, setDraftTo] = useState(values.to);

	const statusLabels = new Map(statusOptions.map((o) => [o.value, o.label]));
	const costUnitLabels = new Map(costUnitOptions.map((o) => [o.value, o.label]));
	const chips = [] as { id: string; label: string }[];
	if (values.status.length > 0) {
		chips.push({
			id: "status",
			label: t("chipStatus", {
				values: values.status.map((v) => statusLabels.get(v) ?? v).join(", "),
			}),
		});
	}
	if (values.costUnit.length > 0) {
		chips.push({
			id: "costUnit",
			label: t("chipCostUnit", {
				values: values.costUnit.map((v) => costUnitLabels.get(v) ?? v).join(", "),
			}),
		});
	}
	if (values.owner) {
		chips.push({
			id: "owner",
			label: t("fieldOwner"),
		});
	}
	if (values.from && values.to) {
		chips.push({
			id: "createdAt",
			label: t("chipCreated", {
				range: formatDateRange(values.from, values.to),
			}),
		});
	}

	const ownerEditor = ownerOptions ? (
		<div className="flex flex-col gap-1">
			{ownerOptions.map((option) => (
				<label
					className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1 text-[13px] text-foreground hover:bg-surface-hover"
					key={option.value}
				>
					<input
						checked={values.owner === option.value}
						name="filter-owner"
						onChange={(event) => {
							onPatch({ owner: event.target.checked ? option.value : null });
							setEditing(null);
						}}
						type="radio"
					/>
					{option.label}
				</label>
			))}
		</div>
	) : null;

	const editors: Record<string, React.ReactNode> = {
		status: (
			<div className="flex flex-col gap-1">
				{statusOptions.map((option) => {
					const checked = values.status.includes(option.value);
					return (
						<label
							className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1 text-[13px] text-foreground hover:bg-surface-hover"
							key={option.value}
						>
							<input
								checked={checked}
								onChange={(event) => {
									const next = event.target.checked
										? [...values.status, option.value]
										: values.status.filter((v) => v !== option.value);
									onPatch({ status: next });
								}}
								type="checkbox"
							/>
							{option.label}
						</label>
					);
				})}
			</div>
		),
		costUnit: (
			<div className="max-h-64 overflow-y-auto">
				<div className="flex flex-col gap-1">
					{costUnitOptions.map((option) => {
						const checked = values.costUnit.includes(option.value);
						return (
							<label
								className="flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1 text-[13px] text-foreground hover:bg-surface-hover"
								key={option.value}
							>
								<input
									checked={checked}
									onChange={(event) => {
										const next = event.target.checked
											? [...values.costUnit, option.value]
											: values.costUnit.filter((v) => v !== option.value);
										onPatch({ costUnit: next });
									}}
									type="checkbox"
								/>
								{option.label}
							</label>
						);
					})}
				</div>
			</div>
		),
		owner: ownerEditor ?? null,
		createdAt: (
			<div className="flex flex-col gap-2">
				<div className="flex items-center gap-2">
					<label
						className="font-medium text-[13px] text-foreground"
						htmlFor="filter-from"
					>
						{t("dateFrom")}
					</label>
					<input
						className="h-9 rounded-md bg-muted px-2 font-mono text-foreground text-sm ring-1 ring-border"
						id="filter-from"
						onChange={(event) => setDraftFrom(event.target.value)}
						type="date"
						value={draftFrom}
					/>
					<label
						className="font-medium text-[13px] text-foreground"
						htmlFor="filter-to"
					>
						{t("dateTo")}
					</label>
					<input
						className="h-9 rounded-md bg-muted px-2 font-mono text-foreground text-sm ring-1 ring-border"
						id="filter-to"
						onChange={(event) => setDraftTo(event.target.value)}
						type="date"
						value={draftTo}
					/>
				</div>
				<button
					className="self-start rounded-full bg-primary px-4 py-1.5 font-medium text-[13px] text-primary-foreground transition-colors hover:bg-accent-700"
					onClick={() => {
						if (draftFrom && draftTo) {
							onPatch({ from: draftFrom, to: draftTo });
						}
						setEditing(null);
					}}
					type="button"
				>
					{t("apply")}
				</button>
			</div>
		),
	};

	return (
		<div
			className={cn("flex flex-col gap-2", className)}
			data-slot="app-filter-chips"
		>
			<FilterChipBuilder
				active={chips}
				fields={[
					{ key: "status", label: t("fieldStatus") },
					{ key: "costUnit", label: t("fieldCostUnit") },
					...(ownerOptions ? [{ key: "owner", label: t("fieldOwner") }] : []),
					{ key: "createdAt", label: t("fieldCreated") },
				]}
				labels={{
					addFilter: t("addFilter"),
					clear: t("clear"),
					filters: t("filters"),
					removeAnnouncement: t("remove"),
				}}
				onAdd={(fieldKey) => {
					setDraftFrom(values.from);
					setDraftTo(values.to);
					setEditing(fieldKey as typeof editing);
				}}
				onClearAll={() => {
					onPatch({ status: [], costUnit: [], owner: null, from: "", to: "" });
					setEditing(null);
				}}
				onRemove={(id) => {
					if (id === "status") onPatch({ status: [] });
					if (id === "costUnit") onPatch({ costUnit: [] });
					if (id === "owner") onPatch({ owner: null });
					if (id === "createdAt") onPatch({ from: "", to: "" });
				}}
			/>
			{editing ? (
				<div
					className="w-fit min-w-64 rounded-lg bg-card p-2 ring-1 ring-border"
					data-slot="app-filter-editor"
				>
					{editors[editing]}
				</div>
			) : null}
		</div>
	);
}
