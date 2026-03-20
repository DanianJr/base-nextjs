import { type SelectRangeEventHandler, type DateRange } from "react-day-picker";

export interface DateRangePickerProps {
  date?: DateRange;
  onDateChange?: SelectRangeEventHandler;
  placeholder?: string;
  className?: string;
  label?: string;
  timeFormat?: "hh:mm" | "hh:mm:ss";
  icon?: React.ReactNode;
}
