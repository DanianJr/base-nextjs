import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "@/components/ui/select";
import { SELECT_SIZES } from "@/constants/ui/select";

const meta: Meta<typeof Select> = {
  title: "UI/Select",
  component: Select,
  tags: ["autodocs"],
  argTypes: {
    triggerSize: {
      control: "select",
      options: Object.values(SELECT_SIZES),
    },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

const options = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
  { label: "Orange", value: "orange" },
];

export const Default: Story = {
  args: {
    placeholder: "Select a fruit",
    options,
  },
};

export const WithLabel: Story = {
  args: {
    label: "Fruits",
    placeholder: "Select a fruit",
    options,
  },
};

export const Small: Story = {
  args: {
    triggerSize: SELECT_SIZES.SM,
    placeholder: "Select a fruit",
    options,
  },
};

export const CustomClassName: Story = {
  args: {
    placeholder: "Select a fruit",
    options,
    triggerClassName: "w-[200px] border-primary",
    contentClassName: "bg-slate-50",
  },
};
