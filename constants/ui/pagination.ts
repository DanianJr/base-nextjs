export const PAGINATION_SIZES = {
  DEFAULT: "default",
  ICON: "icon",
  SM: "sm",
} as const;

export const PAGINATION_CONFIG = {
  MAX_VISIBLE_PAGES: 5,
} as const;

export type PaginationSize =
  (typeof PAGINATION_SIZES)[keyof typeof PAGINATION_SIZES];
