import { type ComponentProps } from "react";
import { type VariantProps } from "class-variance-authority";
import type { buttonVariants } from "@/constants/ui/button";

export interface ButtonProps
  extends ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}
