import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";

const meta: Meta<typeof DatePicker> = {
  title: "UI/Complex/DatePicker",
  component: DatePicker,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  args: {
    label: "Pick a date",
  },
  render: (args) => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="flex h-[400px] flex-col items-center gap-4 p-10">
        <DatePicker {...args} date={date} onDateChange={setDate} />
        {date && (
          <p className="text-sm font-medium text-slate-500">
            Selected Date: {date.toLocaleDateString()}
          </p>
        )}
      </div>
    );
  },
};

export const WithTime: Story = {
  args: {
    label: "Date & Time",
    timeFormat: "hh:mm",
  },
  render: (args) => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="flex h-[450px] flex-col items-center gap-4 p-10">
        <DatePicker {...args} date={date} onDateChange={setDate} />
        {date && (
          <p className="text-sm font-medium text-slate-500">
            Selected: {date.toLocaleString()}
          </p>
        )}
      </div>
    );
  },
};

export const WithSeconds: Story = {
  args: {
    label: "Precise Time",
    timeFormat: "hh:mm:ss",
  },
  render: (args) => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    return (
      <div className="flex h-[450px] flex-col items-center gap-4 p-10">
        <DatePicker {...args} date={date} onDateChange={setDate} />
        {date && (
          <p className="text-sm font-medium text-slate-500">
            Selected: {date.toLocaleString()}
          </p>
        )}
      </div>
    );
  },
};
