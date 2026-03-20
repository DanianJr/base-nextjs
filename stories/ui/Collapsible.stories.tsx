import type { Meta, StoryObj } from "@storybook/react";
import { ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import { Collapsible } from "@/components/ui/collapsible";
import { Title } from "@/components/ui/title";
import { Button } from "@/components/ui/button";

const meta: Meta<typeof Collapsible> = {
  title: "UI/Complex/Collapsible",
  component: Collapsible,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Collapsible>;

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false);
    return (
      <div className="w-[350px] space-y-2 p-10">
        <Collapsible
          {...args}
          open={open}
          onOpenChange={setOpen}
          trigger={
            <div className="border-ring flex items-center justify-between space-x-4 rounded-lg border bg-slate-50 px-4 py-2 dark:bg-slate-800">
              <Title size="default">@peduarte starred 3 repositories</Title>
              <Button
                variant="ghost"
                size="sm"
                className="w-9 p-0 text-slate-500"
              >
                <ChevronsUpDown className="h-4 w-4" />
                <span className="sr-only">Toggle</span>
              </Button>
            </div>
          }
          content={
            <div className="space-y-2 pt-2">
              <div className="border-ring rounded-md border bg-white px-4 py-3 font-mono text-sm dark:bg-slate-900">
                @radix-ui/react
              </div>
              <div className="border-ring rounded-md border bg-white px-4 py-3 font-mono text-sm dark:bg-slate-900">
                @stitches/react
              </div>
            </div>
          }
        />
      </div>
    );
  },
};
