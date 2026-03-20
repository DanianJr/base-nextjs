import type { Meta, StoryObj } from "@storybook/react";
import { InputOTP } from "@/components/ui/input-otp";

const meta: Meta<typeof InputOTP> = {
  title: "UI/Form/InputOTP",
  component: InputOTP,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputOTP>;

export const Default: Story = {
  args: {
    maxLength: 6,
  },
};

export const FourDigits: Story = {
  args: {
    maxLength: 4,
  },
};

export const Disabled: Story = {
  args: {
    maxLength: 6,
    disabled: true,
  },
};
