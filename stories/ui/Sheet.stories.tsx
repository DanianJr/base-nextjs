import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SHEET_SIDES } from "@/constants/ui/sheet";

const meta: Meta<typeof Sheet> = {
  title: "UI/Overlay/Sheet",
  component: Sheet,
  tags: ["autodocs"],
  argTypes: {
    side: {
      control: "select",
      options: Object.values(SHEET_SIDES),
    },
  },
};

export default meta;
type Story = StoryObj<typeof Sheet>;

export const Default: Story = {
  args: {
    header: "Edit profile",
    description:
      "Make changes to your profile here. Click save when you're done.",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Sheet (Right)
        </Button>
        <Sheet
          {...args}
          open={open}
          onOpenChange={setOpen}
          footer={
            <Button className="w-full" onClick={() => setOpen(false)}>
              Save changes
            </Button>
          }
        >
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Name</label>
              <Input placeholder="Pedro Duarte" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input placeholder="@peduarte" />
            </div>
          </div>
        </Sheet>
      </div>
    );
  },
};

export const Left: Story = {
  args: {
    side: SHEET_SIDES.LEFT,
    header: "Sidebar Menu",
    description: "Navigation items can go here.",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Left Sheet
        </Button>
        <Sheet {...args} open={open} onOpenChange={setOpen}>
          <nav className="flex flex-col gap-4 py-8">
            <a
              href="#"
              className="hover:text-primary font-medium text-slate-500 hover:underline"
            >
              Home
            </a>
            <a
              href="#"
              className="hover:text-primary font-medium text-slate-500 hover:underline"
            >
              Products
            </a>
            <a
              href="#"
              className="hover:text-primary font-medium text-slate-500 hover:underline"
            >
              About
            </a>
          </nav>
        </Sheet>
      </div>
    );
  },
};
