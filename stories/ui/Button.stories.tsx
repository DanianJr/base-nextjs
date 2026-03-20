import type { Meta, StoryObj } from "@storybook/react";
import { Mail, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BUTTON_VARIANTS, BUTTON_SIZES } from "@/constants/ui/button";

const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: Object.values(BUTTON_VARIANTS),
    },
    size: {
      control: "select",
      options: Object.values(BUTTON_SIZES),
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    children: "Button",
  },
};

export const Secondary: Story = {
  args: {
    variant: BUTTON_VARIANTS.SECONDARY,
    children: "Secondary",
  },
};

export const Outline: Story = {
  args: {
    variant: BUTTON_VARIANTS.OUTLINE,
    children: "Outline",
  },
};

export const Ghost: Story = {
  args: {
    variant: BUTTON_VARIANTS.GHOST,
    children: "Ghost",
  },
};

export const Link: Story = {
  args: {
    variant: BUTTON_VARIANTS.LINK,
    children: "Link",
  },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Mail className="size-4" /> Login with Email
      </>
    ),
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
    children: "Please wait",
  },
};

export const CustomIconLoading: Story = {
  args: {
    disabled: true,
    children: (
      <>
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Authenticating...
      </>
    ),
  },
};

export const Large: Story = {
  args: {
    size: BUTTON_SIZES.LG,
    children: "Large Button",
  },
};

export const Small: Story = {
  args: {
    size: BUTTON_SIZES.SM,
    children: "Small Button",
  },
};
