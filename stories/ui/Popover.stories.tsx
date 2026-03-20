import type { Meta, StoryObj } from "@storybook/react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const meta: Meta<typeof Popover> = {
  title: "UI/Overlay/Popover",
  component: Popover,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Default: Story = {
  render: (args) => (
    <div className="flex h-[300px] w-full justify-center pt-20">
      <Popover {...args}>
        <PopoverTrigger asChild>
          <Button variant="outline">Open Popover</Button>
        </PopoverTrigger>
        <PopoverContent className="w-80">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="leading-none font-medium">Dimensions</h4>
              <p className="text-muted-foreground text-sm">
                Set the dimensions for the layer.
              </p>
            </div>
            <div className="grid gap-2">
              <div className="grid grid-cols-3 items-center gap-4">
                <label className="text-sm">Width</label>
                <Input defaultValue="100%" className="col-span-2 h-8" />
              </div>
              <div className="grid grid-cols-3 items-center gap-4">
                <label className="text-sm">Max-height</label>
                <Input defaultValue="none" className="col-span-2 h-8" />
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  ),
};

export const Simple: Story = {
  render: (args) => (
    <div className="flex h-[200px] w-full justify-center pt-10">
      <Popover {...args}>
        <PopoverTrigger asChild>
          <Button variant="outline">Quick Info</Button>
        </PopoverTrigger>
        <PopoverContent className="w-56 p-4 text-center text-sm">
          This is a simple popover content without complex forms.
        </PopoverContent>
      </Popover>
    </div>
  ),
};
