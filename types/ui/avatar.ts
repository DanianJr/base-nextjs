import { type ComponentProps, type ReactNode } from "react";
import type { Avatar as AvatarPrimitive } from "radix-ui";
import { type VariantProps } from "class-variance-authority";
import type { avatarVariants } from "@/constants/ui/avatar";

export interface AvatarProps
  extends
    ComponentProps<typeof AvatarPrimitive.Root>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  fallback?: ReactNode;
  alt?: string;
}
