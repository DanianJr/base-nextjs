export const SELECT_SIZES = {
  DEFAULT: "default",
  SM: "sm",
} as const;

export type SelectSize = (typeof SELECT_SIZES)[keyof typeof SELECT_SIZES];
