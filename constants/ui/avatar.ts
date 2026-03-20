import { cva } from "class-variance-authority";

export const AVATAR_SIZES = {
  DEFAULT: "default",
  SM: "sm",
  LG: "lg",
} as const;

export const avatarVariants = cva(
  "group/avatar after:border-border relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:mix-blend-darken dark:after:mix-blend-lighten",
  {
    variants: {
      size: {
        [AVATAR_SIZES.DEFAULT]: "size-8",
        [AVATAR_SIZES.SM]: "size-6",
        [AVATAR_SIZES.LG]: "size-10",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);
