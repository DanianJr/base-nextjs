"use client";

import { forwardRef } from "react";
import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";
import {
  buttonVariants,
  BUTTON_VARIANTS,
  BUTTON_SIZES,
} from "@/constants/ui/button";
import { type ButtonProps } from "@/types/ui/button";

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = BUTTON_VARIANTS.DEFAULT,
      size = BUTTON_SIZES.DEFAULT,
      asChild = false,
      isLoading = false,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot.Root : "button";

    return (
      <Comp
        data-slot="button"
        data-variant={variant}
        data-size={size}
        disabled={isLoading || props.disabled}
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <div className="flex items-center gap-2">
            {isLoading && <Spinner className="size-4" />}
            {children}
          </div>
        )}
      </Comp>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
