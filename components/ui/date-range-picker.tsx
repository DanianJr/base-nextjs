"use client";

import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { type DateRangePickerProps } from "@/types/ui/date-range-picker";

export function DateRangePicker({
  date,
  onDateChange,
  placeholder = "Pick a date range",
  className,
  label,
  timeFormat,
}: DateRangePickerProps) {
  const formatStr = timeFormat
    ? timeFormat === "hh:mm:ss"
      ? "LLL dd, y HH:mm:ss"
      : "LLL dd, y HH:mm"
    : "LLL dd, y";

  return (
    <div className={cn("grid w-full items-center gap-1.5", className)}>
      {label && <label className="text-sm font-medium">{label}</label>}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={cn(
              "bg-light text-dark border-ring h-8 w-full justify-start px-2.5 py-1 text-left font-normal",
              !date && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4 text-slate-500" />
            {date?.from ? (
              date.to ? (
                <>
                  {format(date.from, formatStr)} - {format(date.to, formatStr)}
                </>
              ) : (
                format(date.from, formatStr)
              )
            ) : (
              <span>{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="bg-light w-auto p-0" align="start">
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from}
            selected={date}
            onSelect={onDateChange}
            numberOfMonths={2}
            timeFormat={timeFormat}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}
