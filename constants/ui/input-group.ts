import { cva } from "class-variance-authority";

export const INPUT_GROUP_ADDON_ALIGN = {
  INLINE_START: "inline-start",
  INLINE_END: "inline-end",
  BLOCK_START: "block-start",
  BLOCK_END: "block-end",
} as const;

export const inputGroupAddonVariants = cva(
  "flex h-auto cursor-text items-center justify-center gap-2 py-1.5 text-sm font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        [INPUT_GROUP_ADDON_ALIGN.INLINE_START]:
          "order-first pl-2 has-[>button]:ml-[-0.3rem] has-[>kbd]:ml-[-0.15rem]",
        [INPUT_GROUP_ADDON_ALIGN.INLINE_END]:
          "order-last pr-2 has-[>button]:mr-[-0.3rem] has-[>kbd]:mr-[-0.15rem]",
        [INPUT_GROUP_ADDON_ALIGN.BLOCK_START]:
          "order-first w-full justify-start px-2.5 pt-2 group-has-[>input]/input-group:pt-2 [.border-b]:pb-2",
        [INPUT_GROUP_ADDON_ALIGN.BLOCK_END]:
          "order-last w-full justify-start px-2.5 pb-2 group-has-[>input]/input-group:pb-2 [.border-t]:pt-2",
      },
    },
    defaultVariants: {
      align: "inline-start",
    },
  }
);

export const INPUT_GROUP_BUTTON_SIZES = {
  XS: "xs",
  SM: "sm",
  ICON_XS: "icon-xs",
  ICON_SM: "icon-sm",
} as const;

export const inputGroupButtonVariants = cva(
  "flex items-center gap-2 text-sm shadow-none",
  {
    variants: {
      size: {
        [INPUT_GROUP_BUTTON_SIZES.XS]:
          "h-6 gap-1 rounded-[calc(var(--radius)-3px)] px-1.5 [&>svg:not([class*='size-'])]:size-3.5",
        [INPUT_GROUP_BUTTON_SIZES.SM]: "",
        [INPUT_GROUP_BUTTON_SIZES.ICON_XS]:
          "size-6 rounded-[calc(var(--radius)-3px)] p-0 has-[>svg]:p-0",
        [INPUT_GROUP_BUTTON_SIZES.ICON_SM]: "size-8 p-0 has-[>svg]:p-0",
      },
    },
    defaultVariants: {
      size: "xs",
    },
  }
);
