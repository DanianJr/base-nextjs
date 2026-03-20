import type { Meta, StoryObj } from "@storybook/react";
import { Bold, Italic, Underline } from "lucide-react";
import { Toggle } from "@/components/ui/toggle";

const meta: Meta<typeof Toggle> = {
  title: "UI/Form/Toggle",
  component: Toggle,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline"],
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Default: Story = {
  args: {
    children: <Bold className="size-4" />,
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: <Italic className="size-4" />,
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    children: <Underline className="size-5" />,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: <Bold className="size-4" />,
  },
};
