import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "@/components/ui/spinner";

const meta: Meta<typeof Spinner> = {
  title: "UI/Feedback/Spinner",
  component: Spinner,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: {
    className: "size-8 text-primary",
  },
  render: (args) => (
    <div className="flex h-[100px] w-full items-center justify-center">
      <Spinner {...args} />
    </div>
  ),
};

export const Large: Story = {
  args: {
    className: "size-12 text-slate-400",
  },
  render: (args) => (
    <div className="flex h-[100px] w-full items-center justify-center">
      <Spinner {...args} />
    </div>
  ),
};

export const Small: Story = {
  args: {
    className: "size-4 text-white",
  },
  render: (args) => (
    <div className="bg-primary flex h-[100px] w-full items-center justify-center rounded-xl">
      <Spinner {...args} />
    </div>
  ),
};
