import { type SelectSingleEventHandler } from "react-day-picker";

export interface DatePickerProps {
  date?: Date;
  onDateChange?: SelectSingleEventHandler;
  placeholder?: string;
  className?: string;
  label?: string;
  timeFormat?: "hh:mm" | "hh:mm:ss";
  icon?: React.ReactNode;
}
