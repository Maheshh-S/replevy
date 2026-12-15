import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusBadge } from "./status-badge";

const meta: Meta<typeof StatusBadge> = {
	component: StatusBadge,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
	},
};

export default meta;

type Story = StoryObj<typeof StatusBadge>;

export const AllSixStates: Story = {
	args: { label: "Draft", state: "DRAFT" },
	render: () => (
		<div className="flex flex-wrap items-center gap-3">
			<StatusBadge label="Draft" state="DRAFT" />
			<StatusBadge label="Pending approval" state="PENDING_APPROVAL" />
			<StatusBadge label="Needs revision" state="NEEDS_REVISION" />
			<StatusBadge label="Accepted" state="ACCEPTED" />
			<StatusBadge label="Rejected" state="REJECTED" />
			<StatusBadge label="Paid" state="PAID" />
		</div>
	),
};

export const Small: Story = {
	args: { label: "Pending approval", size: "sm", state: "PENDING_APPROVAL" },
};
