import type { Meta, StoryObj } from "@storybook/react";
import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";

const meta: Meta<typeof Progress> = {
  title: "UI/Feedback/Progress",
  component: Progress,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Default: Story = {
  args: {
    value: 65,
    className: "w-[60%] h-2",
  },
  render: (args) => (
    <div className="flex h-[100px] w-full flex-col items-center justify-center p-10">
      <div className="w-full max-w-md space-y-2">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>Loading Progress</span>
          <span>{args.value}%</span>
        </div>
        <Progress {...args} />
      </div>
    </div>
  ),
};

export const Animated: Story = {
  args: {
    className: "w-full h-2",
  },
  render: (args) => {
    const [progress, setProgress] = useState(13);

    useEffect(() => {
      const timer = setTimeout(() => setProgress(66), 500);
      return () => clearTimeout(timer);
    }, []);

    return (
      <div className="flex h-[100px] w-full flex-col items-center justify-center p-10">
        <div className="w-full max-w-md space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-500">
            <span>Dynamic Value</span>
            <span>{progress}%</span>
          </div>
          <Progress {...args} value={progress} />
        </div>
      </div>
    );
  },
};
