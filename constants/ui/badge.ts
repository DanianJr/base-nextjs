import { cva } from "class-variance-authority";

export const BADGE_VARIANTS = {
  DEFAULT: "default",
  SECONDARY: "secondary",
  ACTIVE: "active",
  PENDING: "pending",
  INACTIVE: "inactive",
} as const;

export const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        [BADGE_VARIANTS.DEFAULT]: "bg-blue-400 text-blue-300",
        [BADGE_VARIANTS.SECONDARY]: "bg-purple-100 text-purple-200",
        [BADGE_VARIANTS.ACTIVE]: "bg-success-300 text-success-200",
        [BADGE_VARIANTS.PENDING]: "bg-orange-100 text-orange-200",
        [BADGE_VARIANTS.INACTIVE]: "bg-inactive-200 text-inactive-100",
      },
    },
    defaultVariants: {
      variant: BADGE_VARIANTS.DEFAULT,
    },
  }
);
