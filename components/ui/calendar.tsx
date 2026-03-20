"use client";

import {
  useEffect,
  useRef,
  type MouseEvent,
  type KeyboardEvent,
  type ComponentProps,
} from "react";
import {
  DayPicker,
  getDefaultClassNames,
  type DayButton,
  type Locale,
} from "react-day-picker";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronDownIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { type CalendarProps } from "@/types/ui/calendar";
import { buttonVariants } from "@/constants/ui/button";
import {
  ComboboxContent,
  ComboboxInput,
  ComboboxRoot,
  ComboboxTrigger,
  VirtualizedComboboxList,
} from "@/components/ui/combobox";

function TimePicker({
  date,
  onChange,
  showSeconds,
}: {
  date?: Date;
  onChange: (date: Date) => void;
  showSeconds?: boolean;
}) {
  const hours = Array.from({ length: 24 }, (_, i) => ({
    label: i.toString().padStart(2, "0"),
    value: i.toString().padStart(2, "0"),
  }));
  const minutes = Array.from({ length: 60 }, (_, i) => ({
    label: i.toString().padStart(2, "0"),
    value: i.toString().padStart(2, "0"),
  }));

  const currentHour = date ? date.getHours().toString().padStart(2, "0") : "00";
  const currentMinute = date
    ? date.getMinutes().toString().padStart(2, "0")
    : "00";
  const currentSecond = date
    ? date.getSeconds().toString().padStart(2, "0")
    : "00";

  const handleTimeChange = (
    type: "hour" | "minute" | "second",
    value: string | null
  ) => {
    if (!value) return;
    const newDate = date ? new Date(date) : new Date();
    if (type === "hour") newDate.setHours(parseInt(value));
    if (type === "minute") newDate.setMinutes(parseInt(value));
    if (type === "second") newDate.setSeconds(parseInt(value));
    onChange(newDate);
  };

  return (
    <div className="flex items-center justify-center gap-1.5 border-t border-slate-100 bg-slate-50/30 p-2 pt-3">
      <VirtualizedSelect
        label="Hour"
        value={currentHour}
        options={hours}
        onValueChange={(v) => handleTimeChange("hour", v)}
      />
      <VirtualizedSelect
        label="Min"
        value={currentMinute}
        options={minutes}
        onValueChange={(v) => handleTimeChange("minute", v)}
      />
      {showSeconds && (
        <VirtualizedSelect
          label="Sec"
          value={currentSecond}
          options={minutes}
          onValueChange={(v) => handleTimeChange("second", v)}
        />
      )}
    </div>
  );
}

const VirtualizedSelect = ({
  value,
  options,
  onValueChange,
  label,
}: {
  value: string;
  options: { label: string; value: string }[];
  onValueChange: (v: string | null) => void;
  label: string;
}) => (
  <div className="flex flex-col gap-0.5">
    <span className="px-1 text-[9px] font-black tracking-tight text-slate-400 uppercase">
      {label}
    </span>
    <ComboboxRoot value={value} onValueChange={onValueChange}>
      <ComboboxTrigger className="focus:ring-primary/20 flex h-7 w-[52px] cursor-pointer items-center justify-between rounded-md border border-slate-200 bg-white px-1.5 py-0 text-[11px] font-medium outline-none hover:bg-slate-50 focus:ring-1">
        <span>{value}</span>
        <ChevronDownIcon className="size-3 text-slate-500 opacity-40" />
      </ComboboxTrigger>
      <ComboboxContent className="min-w-[70px] bg-white shadow-lg" side="top">
        <VirtualizedComboboxList options={options} value={value} height={120} />
      </ComboboxContent>
    </ComboboxRoot>
  </div>
);

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "dropdown",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  timeFormat,
  ...props
}: CalendarProps) {
  const defaultClassNames = getDefaultClassNames();

  // Use more specific types to avoid 'any' lint errors
  type SelectedType = Date | { from?: Date; to?: Date } | Date[] | undefined;
  type OnSelectType = (
    date: SelectedType,
    selectedDay: Date,
    modifiers: Record<string, boolean>,
    e: MouseEvent | KeyboardEvent
  ) => void;

  const { onSelect, selected, mode, ...rest } = props as CalendarProps & {
    onSelect?: OnSelectType;
    selected?: SelectedType;
    mode?: "single" | "multiple" | "range";
  };

  const handleDateSelect: OnSelectType = (date, selectedDay, modifiers, e) => {
    if (onSelect) {
      if (mode === "single" && date instanceof Date) {
        const currentTime = selected instanceof Date ? selected : new Date();
        const finalDate = new Date(date);
        finalDate.setHours(currentTime.getHours());
        finalDate.setMinutes(currentTime.getMinutes());
        finalDate.setSeconds(currentTime.getSeconds());
        onSelect(finalDate, selectedDay, modifiers, e);
      } else if (
        mode === "range" &&
        date &&
        typeof date === "object" &&
        ("from" in date || "to" in date)
      ) {
        const range = date as { from?: Date; to?: Date };
        const oldRange = (selected as { from?: Date; to?: Date }) || {};

        const newFrom = range.from ? new Date(range.from) : undefined;
        if (newFrom && oldRange.from) {
          newFrom.setHours(
            oldRange.from.getHours(),
            oldRange.from.getMinutes(),
            oldRange.from.getSeconds()
          );
        }

        const newTo = range.to ? new Date(range.to) : undefined;
        if (newTo && oldRange.to) {
          newTo.setHours(
            oldRange.to.getHours(),
            oldRange.to.getMinutes(),
            oldRange.to.getSeconds()
          );
        }

        onSelect(
          { from: newFrom, to: newTo } as SelectedType,
          selectedDay,
          modifiers,
          e
        );
      } else {
        onSelect(date, selectedDay, modifiers, e);
      }
    }
  };

  const handleTimeChange = (newTime: Date, type: "single" | "from" | "to") => {
    if (mode === "single" && onSelect && selected instanceof Date) {
      const newDate = new Date(selected);
      newDate.setHours(newTime.getHours());
      newDate.setMinutes(newTime.getMinutes());
      newDate.setSeconds(newTime.getSeconds());
      onSelect(newDate, newDate, {}, {} as unknown as MouseEvent);
    } else if (mode === "range" && onSelect) {
      const range = (selected as { from?: Date; to?: Date }) || {};
      if (type === "from" && range.from) {
        const newFrom = new Date(range.from);
        newFrom.setHours(newTime.getHours());
        newFrom.setMinutes(newTime.getMinutes());
        newFrom.setSeconds(newTime.getSeconds());
        onSelect(
          { ...range, from: newFrom } as SelectedType,
          newFrom,
          {},
          {} as unknown as MouseEvent
        );
      } else if (type === "to" && range.to) {
        const newTo = new Date(range.to);
        newTo.setHours(newTime.getHours());
        newTo.setMinutes(newTime.getMinutes());
        newTo.setSeconds(newTime.getSeconds());
        onSelect(
          { ...range, to: newTo } as SelectedType,
          newTo,
          {},
          {} as unknown as MouseEvent
        );
      }
    }
  };

  return (
    <div className="flex flex-col">
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn(
          "group/calendar bg-light border-ring p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
          String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
          String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
          className
        )}
        captionLayout={captionLayout}
        startMonth={new Date(1900, 0)}
        endMonth={new Date(new Date().getFullYear() + 50, 11)}
        locale={locale}
        formatters={{
          formatMonthDropdown: (date) =>
            date.toLocaleString(locale?.code, { month: "short" }),
          ...formatters,
        }}
        classNames={{
          root: cn("w-fit", defaultClassNames.root),
          months: cn(
            "relative flex flex-col gap-4 md:flex-row",
            defaultClassNames.months
          ),
          month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
          nav: cn(
            "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
            defaultClassNames.nav
          ),
          button_previous: cn(
            buttonVariants({ variant: buttonVariant }),
            "size-(--cell-size) p-0 select-none aria-disabled:opacity-5 cursor-pointer",
            defaultClassNames.button_previous
          ),
          button_next: cn(
            buttonVariants({ variant: buttonVariant }),
            "size-(--cell-size) p-0 select-none aria-disabled:opacity-5 cursor-pointer",
            defaultClassNames.button_next
          ),
          month_caption: cn(
            "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size) z-10",
            defaultClassNames.month_caption
          ),
          dropdowns: cn(
            "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
            defaultClassNames.dropdowns
          ),
          dropdown_root: cn(
            "relative rounded-(--cell-radius)",
            defaultClassNames.dropdown_root
          ),
          dropdown: cn(
            "absolute inset-0 bg-popover opacity-0",
            defaultClassNames.dropdown
          ),
          caption_label: cn(
            "font-medium select-none",
            captionLayout === "label"
              ? "text-sm"
              : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
            defaultClassNames.caption_label
          ),
          table: "w-full border-collapse ",
          weekdays: cn("flex", defaultClassNames.weekdays),
          weekday: cn(
            "flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none",
            defaultClassNames.weekday
          ),
          week: cn("mt-2 flex w-full", defaultClassNames.week),
          week_number_header: cn(
            "w-(--cell-size) select-none",
            defaultClassNames.week_number_header
          ),
          week_number: cn(
            "text-[0.8rem] text-muted-foreground select-none",
            defaultClassNames.week_number
          ),
          day: cn(
            "group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)",
            props.showWeekNumber
              ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)"
              : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)",
            defaultClassNames.day
          ),
          day_button: cn(
            buttonVariants({ variant: "ghost" }),
            "size-(--cell-size) p-0 font-normal aria-selected:opacity-100 cursor-pointer",
            defaultClassNames.day_button
          ),
          range_start: cn(
            "relative isolate z-0 rounded-l-(--cell-radius) bg-gray-200 after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-gray-200",
            defaultClassNames.range_start
          ),
          range_middle: cn(
            "bg-gray-200 rounded-none",
            defaultClassNames.range_middle
          ),
          range_end: cn(
            "relative isolate z-0 rounded-r-(--cell-radius) bg-gray-200 after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-gray-200",
            defaultClassNames.range_end
          ),
          today: cn(
            "rounded-(--cell-radius) bg-muted text-foreground data-[selected=true]:rounded-none",
            defaultClassNames.today
          ),
          outside: cn(
            "text-muted-foreground aria-selected:text-muted-foreground",
            defaultClassNames.outside
          ),
          disabled: cn(
            "text-muted-foreground opacity-50",
            defaultClassNames.disabled
          ),
          hidden: cn("invisible", defaultClassNames.hidden),
          ...classNames,
        }}
        {...rest}
        mode={mode as "single"}
        selected={selected as undefined}
        onSelect={handleDateSelect as unknown as OnSelectType}
        components={{
          Root: ({ className, rootRef, ...props }) => {
            return (
              <div
                data-slot="calendar"
                ref={rootRef}
                className={cn(className)}
                {...props}
              />
            );
          },
          Chevron: ({ className, orientation, ...props }) => {
            if (orientation === "left") {
              return (
                <ChevronLeftIcon
                  className={cn("size-4", className)}
                  {...props}
                />
              );
            }

            if (orientation === "right") {
              return (
                <ChevronRightIcon
                  className={cn("size-4", className)}
                  {...props}
                />
              );
            }

            return (
              <ChevronDownIcon className={cn("size-4", className)} {...props} />
            );
          },
          DayButton: ({ ...props }) => (
            <CalendarDayButton locale={locale} {...props} />
          ),
          MonthCaption: ({ children, ...props }) => {
            return (
              <div
                className="flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)"
                {...props}
              >
                {children}
              </div>
            );
          },
          Dropdown: ({ value, onChange, options, dir: _dir, ..._props }) => {
            const selectedOpt = options?.find(
              (option) => option.value === value
            );
            const isYear = (options?.length ?? 0) > 12;

            const handleValueChange = (newValue: string | null) => {
              if (onChange && newValue !== null) {
                const event = {
                  target: { value: newValue },
                } as React.ChangeEvent<HTMLSelectElement>;
                onChange(event);
              }
            };

            const mappedOptions =
              options?.map((o) => ({
                label: o.label,
                value: o.value.toString(),
              })) || [];

            return (
              <ComboboxRoot
                value={value?.toString()}
                onValueChange={handleValueChange}
              >
                <ComboboxTrigger className="flex h-7 w-fit min-w-[70px] cursor-pointer items-center gap-1 border-none bg-transparent px-1 py-0 text-xs font-medium text-nowrap">
                  <span>{selectedOpt?.label}</span>
                </ComboboxTrigger>
                <ComboboxContent
                  className="min-w-[120px]"
                  side="bottom"
                  align="start"
                >
                  <ComboboxInput placeholder="Search..." isSearch />
                  <VirtualizedComboboxList
                    options={mappedOptions}
                    value={value?.toString()}
                    height={isYear ? 200 : 250}
                  />
                </ComboboxContent>
              </ComboboxRoot>
            );
          },
          WeekNumber: ({ children, ...props }) => {
            return (
              <td {...props}>
                <div className="flex size-(--cell-size) items-center justify-center text-center">
                  {children}
                </div>
              </td>
            );
          },
          ...components,
        }}
      />
      {timeFormat && (
        <div className="flex flex-col gap-0 border-t border-slate-100">
          {mode === "single" && (
            <TimePicker
              date={selected as Date | undefined}
              onChange={(t) => handleTimeChange(t, "single")}
              showSeconds={timeFormat === "hh:mm:ss"}
            />
          )}
          {mode === "range" && (
            <div className="flex flex-col md:flex-row md:items-center">
              <div className="flex-1 border-r border-slate-100 last:border-0">
                <div className="bg-slate-50 px-3 py-1 text-[9px] font-bold tracking-tight text-slate-400 uppercase">
                  Start Time
                </div>
                <TimePicker
                  date={(selected as { from?: Date; to?: Date })?.from}
                  onChange={(t) => handleTimeChange(t, "from")}
                  showSeconds={timeFormat === "hh:mm:ss"}
                />
              </div>
              <div className="flex-1 border-r border-slate-100 last:border-0">
                <div className="bg-slate-50 px-3 py-1 text-[9px] font-bold tracking-tight text-slate-400 uppercase">
                  End Time
                </div>
                <TimePicker
                  date={(selected as { from?: Date; to?: Date })?.to}
                  onChange={(t) => handleTimeChange(t, "to")}
                  showSeconds={timeFormat === "hh:mm:ss"}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames();

  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:bg-primary data-[range-end=true]:text-light data-[range-middle=true]:text-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-light data-[selected-single=true]:bg-primary data-[selected-single=true]:text-light dark:hover:text-foreground relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-r-(--cell-radius) data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-gray-200 data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-l-(--cell-radius) [&>span]:text-xs [&>span]:opacity-70",
        defaultClassNames.day,
        className
      )}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
