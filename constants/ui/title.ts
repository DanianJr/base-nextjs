import { cva } from "class-variance-authority";

export const TITLE_SIZES = {
  DEFAULT: "default",
  XL: "xl",
  "2XL": "2xl",
  "3XL": "3xl",
} as const;

export const titleVariants = cva("text-foreground font-bold tracking-tight", {
  variants: {
    size: {
      [TITLE_SIZES.DEFAULT]: "text-base", // 16px
      [TITLE_SIZES.XL]: "text-xl", // 20px
      [TITLE_SIZES["2XL"]]: "text-2xl", // 24px
      [TITLE_SIZES["3XL"]]: "text-3xl", // 30px (1.875rem)
    },
  },
  defaultVariants: {
    size: TITLE_SIZES.DEFAULT,
  },
});
