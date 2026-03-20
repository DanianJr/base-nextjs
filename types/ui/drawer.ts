import { type ComponentProps, type ReactNode } from "react";
import type { Drawer as DrawerPrimitive } from "vaul";

export type DrawerProps = ComponentProps<typeof DrawerPrimitive.Root> & {
  header?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  contentClassName?: string;
  children?: ReactNode;
};
