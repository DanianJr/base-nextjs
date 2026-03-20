import {
  type InputHTMLAttributes,
  type ReactNode,
  type ComponentProps,
} from "react";
import { type VariantProps } from "class-variance-authority";
import type { Button } from "@/components/ui/button";
import type {
  inputGroupAddonVariants,
  inputGroupButtonVariants,
} from "@/constants/ui/input-group";

export interface InputGroupProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode;
  iconPosition?: "start" | "end";
  wrapperClassName?: string;
}

export type InputGroupAddonProps = ComponentProps<"div"> &
  VariantProps<typeof inputGroupAddonVariants>;

export type InputGroupButtonProps = Omit<
  ComponentProps<typeof Button>,
  "size"
> &
  VariantProps<typeof inputGroupButtonVariants>;
