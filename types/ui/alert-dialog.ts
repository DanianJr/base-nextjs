import { type ComponentProps, type ReactNode } from "react";
import type { AlertDialog as AlertDialogPrimitive } from "radix-ui";
import { type VariantProps } from "class-variance-authority";
import type { buttonVariants } from "@/constants/ui/button";
import { type AlertDialogSize } from "@/constants/ui/alert-dialog";

export interface AlertDialogProps extends ComponentProps<
  typeof AlertDialogPrimitive.Root
> {
  header?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  size?: AlertDialogSize;
  contentClassName?: string;
}

export interface AlertDialogActionProps
  extends
    ComponentProps<typeof AlertDialogPrimitive.Action>,
    VariantProps<typeof buttonVariants> {}

export interface AlertDialogCancelProps
  extends
    ComponentProps<typeof AlertDialogPrimitive.Cancel>,
    VariantProps<typeof buttonVariants> {}
