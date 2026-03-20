import type { Meta, StoryObj } from "@storybook/react";
import { Toaster } from "@/components/ui/sonner";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";

const meta: Meta<typeof Toaster> = {
  title: "UI/Feedback/Sonner",
  component: Toaster,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Toaster>;

export const Default: Story = {
  render: () => {
    const toast = useToast();
    return (
      <div className="flex h-[150px] w-full items-center justify-center p-10">
        <Toaster />
        <div className="flex flex-wrap gap-4">
          <Button
            onClick={() =>
              toast.success(
                "Update Successful",
                "Your profile has been updated successfully."
              )
            }
          >
            Success Toast
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              toast.error(
                "Connection Failed",
                "Could not connect to the server. Please try again."
              )
            }
          >
            Error Toast
          </Button>
        </div>
      </div>
    );
  },
};
