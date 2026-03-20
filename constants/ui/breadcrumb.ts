export const BREADCRUMB_STYLES = {
  LIST: "flex flex-wrap items-center gap-1.5 text-sm wrap-break-word text-slate-500",
  ITEM: "inline-flex items-center gap-1",
  LINK: "hover:text-foreground transition-colors",
  PAGE: "font-normal text-slate-900",
  SEPARATOR: "[&>svg]:size-3.5",
  ELLIPSIS: "flex size-5 items-center justify-center [&>svg]:size-4",
} as const;
