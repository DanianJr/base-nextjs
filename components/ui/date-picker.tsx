"use client";

import { format } from "date-fns";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { type DatePickerProps } from "@/types/ui/date-picker";

export function DatePicker({
  date,
  onDateChange,
  placeholder = "Pick a date",
  className,
  label,
  timeFormat,
}: DatePickerProps) {
  const displayFormat = timeFormat
    ? timeFormat === "hh:mm:ss"
      ? "PPP pp"
      : "PPP p"
    : "PPP";

  return (
    <div className={cn("grid w-full items-center gap-1.5", className)}>
      {label && <label className="text-sm font-medium">{label}</label>}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={date ? "default" : "outline"}
            className={cn(
              "bg-light text-dark border-ring h-8 w-full justify-start px-2.5 py-1 text-left font-normal"
            )}
          >
            <CalendarIcon className={cn("mr-2 h-4 w-4 text-slate-500")} />
            {date ? format(date, displayFormat) : <span>{placeholder}</span>}
            <ChevronDown
              className={cn(
                "ml-auto h-4 w-4 opacity-50",
                date ? "text-light" : "text-slate-500"
              )}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="bg-light w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={onDateChange}
            timeFormat={timeFormat}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
