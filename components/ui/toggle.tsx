"use client";

import { Toggle as TogglePrimitive } from "radix-ui";
import { cn } from "@/lib/utils";
import {
  toggleVariants,
  TOGGLE_VARIANTS,
  TOGGLE_SIZES,
} from "@/constants/ui/toggle";
import { type ToggleProps } from "@/types/ui/toggle";

function Toggle({
  className,
  variant = TOGGLE_VARIANTS.DEFAULT,
  size = TOGGLE_SIZES.DEFAULT,
  ...props
}: ToggleProps) {
  return (
    <TogglePrimitive.Root
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
