import { type ComponentProps, type ReactNode } from "react";
import type { Dialog as DialogPrimitive } from "radix-ui";

export interface DialogProps extends ComponentProps<
  typeof DialogPrimitive.Root
> {
  header?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  contentClassName?: string;
  showCloseButton?: boolean;
}

export interface DialogContentProps extends ComponentProps<
  typeof DialogPrimitive.Content
> {
  showCloseButton?: boolean;
}
