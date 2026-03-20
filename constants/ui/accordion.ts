export const ACCORDION_ANIMATIONS = {
  DOWN: "animate-accordion-down",
  UP: "animate-accordion-up",
} as const;

export const ACCORDION_STYLES = {
  TRIGGER: {
    DEFAULT:
      "flex flex-1 items-start justify-between py-4 text-left text-sm font-medium transition-all outline-none hover:text-primary focus-visible:text-primary disabled:pointer-events-none disabled:opacity-50",
    ICON: "pointer-events-none shrink-0",
  },
  CONTENT: {
    WRAPPER: "overflow-hidden text-sm",
    INNER:
      "h-(--radix-accordion-content-height) pt-0 pb-2.5 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
  },
} as const;
