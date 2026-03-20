import { type HTMLAttributes } from "react";
import { type VariantProps } from "class-variance-authority";
import type { titleVariants } from "@/constants/ui/title";

export interface TitleProps
  extends
    HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof titleVariants> {
  asChild?: boolean;
  text?: string;
}
