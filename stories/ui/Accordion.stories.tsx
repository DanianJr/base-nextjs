import type { Meta, StoryObj } from "@storybook/react";
import { Accordion } from "@/components/ui/accordion";
import { Title } from "@/components/ui/title";

const meta: Meta<typeof Accordion> = {
  title: "UI/Accordion",
  component: Accordion,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  args: {
    type: "single",
    collapsible: true,
    className: "w-full max-w-md",
    items: [
      {
        value: "item-1",
        title: <Title size="default">Is it accessible?</Title>,
        content: "Yes. It adheres to the WAI-ARIA design pattern.",
      },
      {
        value: "item-2",
        title: <Title size="default">Is it styled?</Title>,
        content:
          "Yes. It comes with default styles that matches the other components' aesthetic.",
      },
      {
        value: "item-3",
        title: <Title size="default">Is it animated?</Title>,
        content:
          "Yes. It's animated by default, but you can disable it if you prefer.",
      },
    ],
  },
};
