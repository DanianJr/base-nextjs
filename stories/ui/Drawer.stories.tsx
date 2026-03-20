import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { DRAWER_DIRECTIONS } from "@/constants/ui/drawer";

const meta: Meta<typeof Drawer> = {
  title: "UI/Overlay/Drawer",
  component: Drawer,
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: "select",
      options: Object.values(DRAWER_DIRECTIONS),
    },
  },
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  args: {
    header: "Drawer Content",
    description: "Slide up from the bottom of the screen.",
    direction: DRAWER_DIRECTIONS.BOTTOM,
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Drawer
        </Button>
        <Drawer
          {...args}
          open={open}
          onOpenChange={setOpen}
          footer={
            <div className="flex w-full flex-col gap-2">
              <Button onClick={() => setOpen(false)}>Submit</Button>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
            </div>
          }
        >
          <div className="flex items-center justify-center p-8 text-center text-slate-500">
            <p>
              This is the drawer content body where you can place any elements.
              It adapts to different screen sizes.
            </p>
          </div>
        </Drawer>
      </div>
    );
  },
};

export const Top: Story = {
  args: {
    header: "Top Drawer",
    direction: DRAWER_DIRECTIONS.TOP,
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Top Drawer
        </Button>
        <Drawer {...args} open={open} onOpenChange={setOpen}>
          <div className="p-8 text-center">Slide from top example.</div>
        </Drawer>
      </div>
    );
  },
};
