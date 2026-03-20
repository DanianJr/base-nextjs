import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@/components/ui/badge";
import { BADGE_VARIANTS } from "@/constants/ui/badge";

const meta: Meta<typeof Badge> = {
  title: "UI/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: Object.values(BADGE_VARIANTS),
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: "Badge",
  },
};

export const Secondary: Story = {
  args: {
    variant: BADGE_VARIANTS.SECONDARY,
    children: "Secondary",
  },
};

export const Active: Story = {
  args: {
    variant: BADGE_VARIANTS.ACTIVE,
    children: "Active",
  },
};

export const Pending: Story = {
  args: {
    variant: BADGE_VARIANTS.PENDING,
    children: "Pending",
  },
};

export const Inactive: Story = {
  args: {
    variant: BADGE_VARIANTS.INACTIVE,
    children: "Inactive",
  },
};
