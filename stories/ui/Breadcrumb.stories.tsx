import type { Meta, StoryObj } from "@storybook/react";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const meta: Meta<typeof Breadcrumb> = {
  title: "UI/Navigation/Breadcrumb",
  component: Breadcrumb,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Breadcrumb>;

export const Default: Story = {
  args: {
    items: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "#" },
      { label: "Components" },
    ],
  },
};

export const Long: Story = {
  args: {
    items: [
      { label: "Home", href: "/" },
      { label: "Project", href: "#" },
      { label: "Settings", href: "#" },
      { label: "General", href: "#" },
      { label: "Security", href: "#" },
      { label: "Advanced" },
    ],
  },
};
