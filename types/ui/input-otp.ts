import { type ComponentProps } from "react";
import type { OTPInput } from "input-otp";

export type InputOTPProps = Omit<
  ComponentProps<typeof OTPInput>,
  "children" | "render"
> & {
  containerClassName?: string;
};

export type BaseInputOTPProps = ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
};

export type InputOTPSlotProps = ComponentProps<"div"> & {
  index: number;
};
