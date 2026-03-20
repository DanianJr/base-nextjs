import { type ComponentProps, type ReactNode } from "react";
import type { Dialog as SheetPrimitive } from "radix-ui";
import { type SheetSide } from "@/constants/ui/sheet";

export interface SheetProps extends ComponentProps<typeof SheetPrimitive.Root> {
  header?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  side?: SheetSide;
  contentClassName?: string;
  showCloseButton?: boolean;
}

export interface SheetContentProps extends ComponentProps<
  typeof SheetPrimitive.Content
> {
  side?: SheetSide;
  showCloseButton?: boolean;
}
