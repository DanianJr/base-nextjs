import { type ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import type { Toggle as TogglePrimitive } from "radix-ui";
import type { toggleVariants } from "@/constants/ui/toggle";

export interface ToggleProps
  extends
    ComponentProps<typeof TogglePrimitive.Root>,
    VariantProps<typeof toggleVariants> {}
