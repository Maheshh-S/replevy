import type { Meta, StoryObj } from "@storybook/react-vite";

import { BudgetProgressBar } from "./budget-progress-bar";

const meta = {
	title: "Components/BudgetProgressBar",
	component: BudgetProgressBar,
	tags: ["autodocs"],
	parameters: {
		layout: "centered",
	},
} satisfies Meta<typeof BudgetProgressBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const UnderBudget: Story = {
	args: {
		cap: 25000,
		formattedCap: "₹25,000",
		formattedUsed: "₹14,500",
		label: "Engineering & Cloud",
		used: 14500,
	},
};

export const ExactlyAtCap: Story = {
	args: {
		cap: 25000,
		formattedCap: "₹25,000",
		formattedUsed: "₹25,000",
		label: "Team Events & Meetups",
		used: 25000,
	},
};

export const OverBudget: Story = {
	args: {
		cap: 25000,
		formattedCap: "₹25,000",
		formattedUsed: "₹31,200",
		label: "Client Travel & Conveyance",
		used: 31200,
	},
};
