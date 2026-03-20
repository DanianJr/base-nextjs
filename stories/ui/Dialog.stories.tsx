import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Title } from "@/components/ui/title";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const meta: Meta<typeof Dialog> = {
  title: "UI/Overlay/Dialog",
  component: Dialog,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Default: Story = {
  args: {
    header: <Title size="xl">Edit profile</Title>,
    description:
      "Make changes to your profile here. Click save when you're done.",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Dialog
        </Button>
        <Dialog
          {...args}
          open={open}
          onOpenChange={setOpen}
          footer={
            <div className="flex w-full justify-end gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Save changes</Button>
            </div>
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
        </Dialog>
      </div>
    );
  },
};

export const Simple: Story = {
  args: {
    header: "Empty Dialog",
    description: "A simple dialog without a footer.",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Simple Dialog
        </Button>
        <Dialog {...args} open={open} onOpenChange={setOpen}>
          <div className="py-10 text-center text-slate-500">
            No footer provided. Click outside or close button to dismiss.
          </div>
        </Dialog>
      </div>
    );
  },
};
