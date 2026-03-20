import type { Meta, StoryObj } from "@storybook/react";
import { Tabs } from "@/components/ui/tabs";

const meta: Meta<typeof Tabs> = {
  title: "UI/Navigation/Tabs",
  component: Tabs,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  args: {
    defaultValue: "account",
    className: "w-[400px]",
    tabs: [
      {
        label: "Account",
        value: "account",
        component: (
          <div className="mt-4 rounded-xl border p-4 text-sm text-slate-500">
            Make changes to your account here.
          </div>
        ),
      },
      {
        label: "Password",
        value: "password",
        component: (
          <div className="mt-4 rounded-xl border p-4 text-sm text-slate-500">
            Change your password here.
          </div>
        ),
      },
    ],
  },
  render: (args) => (
    <div className="flex w-full justify-center p-10">
      <Tabs {...args} />
    </div>
  ),
};

export const LineVariant: Story = {
  args: {
    defaultValue: "tab1",
    variant: "line",
    className: "w-[400px]",
    tabs: [
      {
        label: "Overview",
        value: "tab1",
        component: <div className="mt-4">Overview Content</div>,
      },
      {
        label: "Settings",
        value: "tab2",
        component: <div className="mt-4">Settings Content</div>,
      },
      {
        label: "Activity",
        value: "tab3",
        component: <div className="mt-4">Activity Content</div>,
      },
    ],
  },
  render: (args) => (
    <div className="flex w-full justify-center p-10">
      <Tabs {...args} />
    </div>
  ),
};
