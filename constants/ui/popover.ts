export const POPOVER_ANIMATIONS = {
  OPEN: "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
  CLOSE:
    "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
  SIDE_SLIDE:
    "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
} as const;

export const POPOVER_STYLES = {
  CONTENT:
    "bg-light text-popover-foreground border-ring z-50 flex w-72 origin-(--radix-popover-content-transform-origin) flex-col gap-2.5 rounded-lg border p-2.5 text-sm shadow-md outline-hidden duration-100",
} as const;
