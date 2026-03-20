import { type ComponentProps, type ReactNode } from "react";
import { type VariantProps } from "class-variance-authority";
import type { Tabs as TabsPrimitive } from "radix-ui";
import type { tabsListVariants } from "@/constants/ui/tabs";

export interface TabsProps extends ComponentProps<typeof TabsPrimitive.Root> {
  tabs?: Array<{
    label: string;
    value: string | number;
    component: ReactNode;
  }>;
  variant?: VariantProps<typeof tabsListVariants>["variant"];
  listClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export interface TabsListProps
  extends
    ComponentProps<typeof TabsPrimitive.List>,
    VariantProps<typeof tabsListVariants> {}
