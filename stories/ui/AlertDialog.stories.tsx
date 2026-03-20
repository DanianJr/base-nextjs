import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";
import { Title } from "@/components/ui/title";
import { Button } from "@/components/ui/button";
import { ALERT_DIALOG_SIZES } from "@/constants/ui/alert-dialog";

const meta: Meta<typeof AlertDialog> = {
  title: "UI/Overlay/AlertDialog",
  component: AlertDialog,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: Object.values(ALERT_DIALOG_SIZES),
    },
  },
};

export default meta;
type Story = StoryObj<typeof AlertDialog>;

export const Default: Story = {
  args: {
    header: <Title size="xl">Are you absolutely sure?</Title>,
    description:
      "This action cannot be undone. This will permanently delete your account and remove your data from our servers.",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Alert Dialog
        </Button>
        <AlertDialog
          {...args}
          open={open}
          onOpenChange={setOpen}
          footer={
            <>
              <AlertDialogCancel onClick={() => setOpen(false)}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction onClick={() => setOpen(false)}>
                Continue
              </AlertDialogAction>
            </>
          }
        />
      </div>
    );
  },
};

export const Small: Story = {
  args: {
    size: ALERT_DIALOG_SIZES.SM,
    header: "Confirm Action",
    description: "Are you sure you want to proceed with this small alert?",
  },
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="flex justify-center p-10">
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open Small Alert
        </Button>
        <AlertDialog
          {...args}
          open={open}
          onOpenChange={setOpen}
          footer={
            <>
              <AlertDialogCancel onClick={() => setOpen(false)}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction onClick={() => setOpen(false)}>
                Confirm
              </AlertDialogAction>
            </>
          }
        />
      </div>
    );
  },
};
