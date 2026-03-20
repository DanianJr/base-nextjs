import { type ComponentProps } from "react";
import type { Select as SelectPrimitive } from "radix-ui";
import { type SelectSize } from "@/constants/ui/select";

export type SelectOption = {
  label: string;
  value: string | number;
};

export interface SelectProps extends ComponentProps<
  typeof SelectPrimitive.Root
> {
  options?: SelectOption[];
  placeholder?: string;
  label?: string;
  triggerClassName?: string;
  contentClassName?: string;
  triggerSize?: SelectSize;
}

export interface SelectTriggerProps extends ComponentProps<
  typeof SelectPrimitive.Trigger
> {
  size?: SelectSize;
}
