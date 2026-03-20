import { type ComponentProps } from "react";
import type { Switch as SwitchPrimitive } from "radix-ui";

export interface SwitchProps extends ComponentProps<
  typeof SwitchPrimitive.Root
> {
  size?: "sm" | "default";
}
