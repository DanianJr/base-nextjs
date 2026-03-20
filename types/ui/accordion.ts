import { type ReactNode, type ComponentPropsWithoutRef } from "react";
import type { Accordion as AccordionPrimitive } from "radix-ui";

export interface AccordionItemData {
  title: ReactNode;
  content: ReactNode;
  value?: string;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export type AccordionProps = ComponentPropsWithoutRef<
  typeof AccordionPrimitive.Root
> & {
  items?: AccordionItemData[];
};
