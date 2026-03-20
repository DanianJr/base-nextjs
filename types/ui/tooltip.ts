import { type ComponentProps, type ReactNode } from "react";
import type { Tooltip as TooltipPrimitive } from "radix-ui";

export type TooltipProps = ComponentProps<typeof TooltipPrimitive.Root> & {
  content?: ReactNode;
  side?: ComponentProps<typeof TooltipPrimitive.Content>["side"];
  sideOffset?: ComponentProps<typeof TooltipPrimitive.Content>["sideOffset"];
  align?: ComponentProps<typeof TooltipPrimitive.Content>["align"];
  contentClassName?: string;
  hidden?: boolean;
};
