import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { type DateRange } from "react-day-picker";
import { DateRangePicker } from "@/components/ui/date-range-picker";

const meta: Meta<typeof DateRangePicker> = {
  title: "UI/Complex/DateRangePicker",
  component: DateRangePicker,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DateRangePicker>;

export const Default: Story = {
  args: {
    label: "Pick a range",
  },
  render: (args) => {
    const [date, setDate] = useState<DateRange | undefined>({
      from: new Date(),
      to: new Date(new Date().setDate(new Date().getDate() + 7)),
    });
    return (
      <div className="flex h-[400px] flex-col items-center gap-4 p-10">
        <DateRangePicker {...args} date={date} onDateChange={setDate} />
        {date?.from && (
          <p className="text-sm font-medium text-slate-500">
            Selected Range: {date.from.toLocaleDateString()} -{" "}
            {date.to?.toLocaleDateString() || "..."}
          </p>
        )}
      </div>
    );
  },
};

export const WithTime: Story = {
  args: {
    label: "Range & Time",
    timeFormat: "hh:mm",
  },
  render: (args) => {
    const [date, setDate] = useState<DateRange | undefined>({
      from: new Date(),
      to: new Date(new Date().setHours(new Date().getHours() + 2)),
    });
    return (
      <div className="flex h-[450px] flex-col items-center gap-4 p-10">
        <DateRangePicker {...args} date={date} onDateChange={setDate} />
        {date?.from && (
          <p className="text-sm font-medium text-slate-500">
            Selected: {date.from.toLocaleString()} -{" "}
            {date.to?.toLocaleString() || "..."}
          </p>
        )}
      </div>
    );
  },
};
