export const ALERT_DIALOG_SIZES = {
  DEFAULT: "default",
  SM: "sm",
} as const;

export type AlertDialogSize =
  (typeof ALERT_DIALOG_SIZES)[keyof typeof ALERT_DIALOG_SIZES];
