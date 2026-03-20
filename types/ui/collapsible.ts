import { type ReactNode, type ComponentProps } from "react";
import type { Collapsible as CollapsiblePrimitive } from "radix-ui";

export interface CollapsibleProps extends Omit<
  ComponentProps<typeof CollapsiblePrimitive.Root>,
  "content"
> {
  trigger: ReactNode;
  content: ReactNode;
  triggerClassName?: string;
  contentClassName?: string;
}
