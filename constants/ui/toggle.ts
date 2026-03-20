import { cva } from "class-variance-authority";

export const TOGGLE_VARIANTS = {
  DEFAULT: "default",
  OUTLINE: "outline",
} as const;

export const TOGGLE_SIZES = {
  DEFAULT: "default",
  SM: "sm",
  LG: "lg",
} as const;

export const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-all outline-none hover:bg-muted hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-pressed:bg-muted data-[state=on]:bg-muted dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        [TOGGLE_VARIANTS.DEFAULT]: "bg-transparent",
        [TOGGLE_VARIANTS.OUTLINE]:
          "border border-input bg-transparent hover:bg-muted",
      },
      size: {
        [TOGGLE_SIZES.DEFAULT]: "h-8 min-w-8 px-2",
        [TOGGLE_SIZES.SM]:
          "h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-1.5 text-[0.8rem]",
        [TOGGLE_SIZES.LG]: "h-9 min-w-9 px-2.5",
      },
    },
    defaultVariants: {
      variant: TOGGLE_VARIANTS.DEFAULT,
      size: TOGGLE_SIZES.DEFAULT,
    },
  }
);
