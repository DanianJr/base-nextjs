export const SHEET_SIDES = {
  TOP: "top",
  BOTTOM: "bottom",
  LEFT: "left",
  RIGHT: "right",
} as const;

export type SheetSide = (typeof SHEET_SIDES)[keyof typeof SHEET_SIDES];

export const SHEET_ANIMATIONS = {
  OPEN: "data-open:animate-in data-open:fade-in-0",
  CLOSE: "data-closed:animate-out data-closed:fade-out-0",
} as const;
