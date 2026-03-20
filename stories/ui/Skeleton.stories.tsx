import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "@/components/ui/skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "UI/Feedback/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: {
    className: "h-4 w-[250px]",
  },
  render: (args) => (
    <div className="flex h-[150px] w-full items-center justify-center p-10">
      <Skeleton {...args} />
    </div>
  ),
};

export const ProfileCard: Story = {
  render: () => (
    <div className="flex h-[150px] w-full items-center justify-center p-10">
      <div className="flex items-center space-x-4 rounded-xl border border-slate-100 p-4 dark:border-slate-800">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
        </div>
      </div>
    </div>
  ),
};

export const Circle: Story = {
  args: {
    className: "h-12 w-12 rounded-full",
  },
  render: (args) => (
    <div className="flex h-[150px] w-full items-center justify-center p-10">
      <Skeleton {...args} />
    </div>
  ),
};
