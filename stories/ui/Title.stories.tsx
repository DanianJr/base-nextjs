import type { Meta, StoryObj } from "@storybook/react";
import { Title } from "@/components/ui/title";
import { TITLE_SIZES } from "@/constants/ui/title";

const meta: Meta<typeof Title> = {
  title: "UI/Typography/Title",
  component: Title,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: Object.values(TITLE_SIZES),
    },
  },
};

export default meta;
type Story = StoryObj<typeof Title>;

export const Default: Story = {
  args: {
    text: "Default Title (16px)",
    size: TITLE_SIZES.DEFAULT,
  },
};

export const Large: Story = {
  args: {
    text: "XL Title (20px)",
    size: TITLE_SIZES.XL,
  },
};

export const ExtraLarge: Story = {
  args: {
    text: "2XL Title (24px)",
    size: TITLE_SIZES["2XL"],
  },
};

export const TripleExtraLarge: Story = {
  args: {
    text: "3XL Title (30px)",
    size: TITLE_SIZES["3XL"],
  },
};

export const AsChild: Story = {
  args: {
    text: "Title as H1",
    size: TITLE_SIZES["3XL"],
    asChild: true,
  },
  render: (args) => (
    <Title {...args}>
      <h1>{args.text}</h1>
    </Title>
  ),
};
