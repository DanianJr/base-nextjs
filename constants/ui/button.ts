import { cva } from "class-variance-authority";

export const BUTTON_VARIANTS = {
  DEFAULT: "default",
  OUTLINE: "outline",
  SECONDARY: "secondary",
  GHOST: "ghost",
  DESTRUCTIVE: "destructive",
  LINK: "link",
};

export const BUTTON_SIZES = {
  DEFAULT: "default",
  XS: "xs",
  SM: "sm",
  LG: "lg",
  ICON: "icon",
  ICON_XS: "icon-xs",
  ICON_SM: "icon-sm",
  ICON_LG: "icon-lg",
};

export const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all duration-200 outline-none select-none hover:scale-[1.02] active:scale-[0.98] focus-visible:border-ring focus-visible:ring-1 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-1 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        [BUTTON_VARIANTS.DEFAULT]:
          "bg-primary text-light [a]:hover:bg-primary/80",
        [BUTTON_VARIANTS.OUTLINE]:
          "border-input bg-light shadow-sm hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        [BUTTON_VARIANTS.SECONDARY]:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        [BUTTON_VARIANTS.GHOST]:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        [BUTTON_VARIANTS.DESTRUCTIVE]:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        [BUTTON_VARIANTS.LINK]:
          "text-primary underline-offset-4 hover:underline",
      },
      size: {
        [BUTTON_SIZES.DEFAULT]:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        [BUTTON_SIZES.XS]:
          "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        [BUTTON_SIZES.SM]:
          "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        [BUTTON_SIZES.LG]:
          "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        [BUTTON_SIZES.ICON]: "size-8",
        [BUTTON_SIZES.ICON_XS]:
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        [BUTTON_SIZES.ICON_SM]:
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        [BUTTON_SIZES.ICON_LG]: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);
