import { type DayPicker } from "react-day-picker";
import type { ComponentProps } from "react";
import { type ButtonProps } from "@/types/ui/button";

export type CalendarProps = ComponentProps<typeof DayPicker> & {
  buttonVariant?: ButtonProps["variant"];
  timeFormat?: "hh:mm" | "hh:mm:ss";
};
