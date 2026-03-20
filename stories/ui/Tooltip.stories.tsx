import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";

const meta: Meta<typeof Tooltip> = {
  title: "UI/Overlay/Tooltip",
  component: Tooltip,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Default: Story = {
  args: {
    content: "This is a helpful tooltip!",
    children: <Button variant="outline">Hover over me</Button>,
  },
  render: (args) => (
    <div className="flex h-[150px] w-full items-center justify-center">
      <Tooltip {...args} />
    </div>
  ),
};

export const CustomContent: Story = {
  args: {
    content: (
      <div className="flex items-center gap-2">
        <span className="bg-primary size-2 animate-pulse rounded-full" />
        <span>Rich content support</span>
      </div>
    ),
    children: <Button variant="ghost">Hover for Rich Tooltip</Button>,
  },
  render: (args) => (
    <div className="flex h-[150px] w-full items-center justify-center">
      <Tooltip {...args} />
    </div>
  ),
};

export const LongText: Story = {
  args: {
    content:
      "This is a much longer tooltip description to see how it wraps and behaves when there is more information than usual.",
    children: <Button variant="outline">Hover for Details</Button>,
  },
  render: (args) => (
    <div className="flex h-[150px] w-full items-center justify-center">
      <div className="max-w-[200px]">
        <Tooltip {...args} />
      </div>
    </div>
  ),
};
