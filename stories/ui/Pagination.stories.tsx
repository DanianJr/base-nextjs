import type { Meta, StoryObj } from "@storybook/react";
import { Pagination } from "@/components/ui/pagination";

const meta: Meta<typeof Pagination> = {
  title: "UI/Navigation/Pagination",
  component: Pagination,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Default: Story = {
  args: {
    page: 2,
    limit: 10,
    total: 100,
    getPageHref: (page) => `#page-${page}`,
  },
  render: (args) => (
    <div className="flex w-full justify-center p-10">
      <Pagination {...args} />
    </div>
  ),
};

export const LargeTotal: Story = {
  args: {
    page: 5,
    limit: 10,
    total: 1000,
    getPageHref: (page) => `#page-${page}`,
  },
  render: (args) => (
    <div className="flex w-full justify-center p-10">
      <Pagination {...args} />
    </div>
  ),
};

export const SmallTotal: Story = {
  args: {
    page: 1,
    limit: 10,
    total: 30,
    getPageHref: (page) => `#page-${page}`,
  },
  render: (args) => (
    <div className="flex w-full justify-center p-10">
      <Pagination {...args} />
    </div>
  ),
};
