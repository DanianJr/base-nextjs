import { type ReactNode } from "react";
import type { Combobox as ComboboxPrimitive } from "@base-ui/react";

export type ComboboxOption = {
  label: string;
  value: string | number;
};

export type ComboboxProps = ComboboxPrimitive.Root.Props<string> & {
  children?: ReactNode;
  options?: ComboboxOption[];
  placeholder?: string;
  isSearch?: boolean;
  showClear?: boolean;
  showTrigger?: boolean;
  className?: string;
};

export type ComboboxInputProps = ComboboxPrimitive.Input.Props & {
  showTrigger?: boolean;
  showClear?: boolean;
  isSearch?: boolean;
};

export type ComboboxContentProps = ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >;
