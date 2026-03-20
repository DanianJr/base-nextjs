import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";

const meta: Meta<typeof Calendar> = {
  title: "UI/Complex/Calendar",
  component: Calendar,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Default: Story = {
  args: {
    mode: "single",
    className: "rounded-md border shadow-sm",
  },
  render: (args) => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="flex flex-col items-center gap-4 p-10">
        <Calendar {...args} selected={date} onSelect={setDate} />
        {date && (
          <p className="text-sm font-medium text-slate-500">
            Selected Date: {date.toLocaleDateString()}
          </p>
        )}
      </div>
    );
  },
};

export const Multiple: Story = {
  args: {
    mode: "multiple",
    className: "rounded-md border shadow-sm",
  },
  render: (args) => {
    const [dates, setDates] = useState<Date[] | undefined>([]);
    return (
      <div className="flex flex-col items-center gap-4 p-10">
        <Calendar {...args} selected={dates} onSelect={setDates} />
        {dates && dates.length > 0 && (
          <p className="text-sm font-medium text-slate-500">
            Selected Dates: {dates.length}
          </p>
        )}
      </div>
    );
  },
};
