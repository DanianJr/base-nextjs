export const DRAWER_DIRECTIONS = {
  TOP: "top",
  BOTTOM: "bottom",
  LEFT: "left",
  RIGHT: "right",
} as const;

export type DrawerDirection =
  (typeof DRAWER_DIRECTIONS)[keyof typeof DRAWER_DIRECTIONS];

export const DRAWER_ANIMATIONS = {
  OPEN: "data-open:animate-in data-open:fade-in-0",
  CLOSE: "data-closed:animate-out data-closed:fade-out-0",
} as const;
