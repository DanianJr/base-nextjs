import type { Meta, StoryObj } from "@storybook/react";
import { Avatar } from "@/components/ui/avatar";

const meta: Meta<typeof Avatar> = {
  title: "UI/Data/Avatar",
  component: Avatar,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  args: {
    src: "https://github.com/shadcn.png",
    alt: "@shadcn",
    fallback: "CN",
  },
};

export const WithFallback: Story = {
  args: {
    fallback: "JD",
  },
};

export const Empty: Story = {
  args: {},
};
