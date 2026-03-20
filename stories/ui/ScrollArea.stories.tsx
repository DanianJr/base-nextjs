import type { Meta, StoryObj } from "@storybook/react";
import { ScrollArea } from "@/components/ui/scroll-area";

const meta: Meta<typeof ScrollArea> = {
  title: "UI/Data/ScrollArea",
  component: ScrollArea,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ScrollArea>;

export const Default: Story = {
  args: {
    className: "h-[200px] w-[350px] rounded-md border p-4",
  },
  render: (args) => (
    <div className="flex w-full justify-center p-10">
      <ScrollArea {...args}>
        <div className="space-y-4">
          <h4 className="text-sm leading-none font-medium">
            Principals of design
          </h4>
          {[
            "Contrast",
            "Balance",
            "Emphasis",
            "Proportion",
            "Hierarchy",
            "Repetition",
            "Rhythm",
            "Pattern",
            "White Space",
            "Movement",
            "Variety",
            "Unity",
          ].map((item) => (
            <div key={item} className="text-sm">
              {item}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  ),
};
