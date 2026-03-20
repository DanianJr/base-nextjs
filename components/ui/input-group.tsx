"use client";

import { forwardRef, type ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  inputGroupAddonVariants,
  inputGroupButtonVariants,
  INPUT_GROUP_ADDON_ALIGN,
  INPUT_GROUP_BUTTON_SIZES,
} from "@/constants/ui/input-group";
import {
  type InputGroupProps,
  type InputGroupAddonProps,
  type InputGroupButtonProps,
} from "@/types/ui/input-group";

const InputGroup = forwardRef<HTMLInputElement, InputGroupProps>(
  (
    {
      className,
      wrapperClassName,
      icon,
      iconPosition = "start",
      children,
      ...props
    },
    ref
  ) => {
    const defaultClasses =
      "group/input-group border-input has-disabled:bg-input/50 focus-within:border-ring focus-within:ring-ring has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:bg-input/30 dark:has-disabled:bg-input/80 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40 relative flex h-8 w-full min-w-0 items-center rounded-lg border transition-colors outline-none focus-within:ring-1 in-data-[slot=combobox-content]:focus-within:border-inherit in-data-[slot=combobox-content]:focus-within:ring-0 has-disabled:opacity-50 has-[[data-slot][aria-invalid=true]]:ring-1 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>textarea]:h-auto has-[>[data-align=block-end]]:[&>input]:pt-3 has-[>[data-align=block-start]]:[&>input]:pb-3 has-[>[data-align=inline-end]]:[&>input]:pr-1.5 has-[>[data-align=inline-start]]:[&>input]:pl-1.5";

    // Support legacy children usage
    if (children) {
      return (
        <div
          data-slot="input-group"
          role="group"
          className={cn(defaultClasses, wrapperClassName || className)}
        >
          {children}
        </div>
      );
    }

    // Simplified icon usage
    return (
      <div
        data-slot="input-group"
        role="group"
        className={cn(defaultClasses, wrapperClassName)}
      >
        {icon && iconPosition === "start" && (
          <InputGroupAddon align={INPUT_GROUP_ADDON_ALIGN.INLINE_START}>
            {icon}
          </InputGroupAddon>
        )}
        <InputGroupInput ref={ref} className={className} {...props} />
        {icon && iconPosition === "end" && (
          <InputGroupAddon align={INPUT_GROUP_ADDON_ALIGN.INLINE_END}>
            {icon}
          </InputGroupAddon>
        )}
      </div>
    );
  }
);
InputGroup.displayName = "InputGroup";

function InputGroupAddon({
  className,
  align = INPUT_GROUP_ADDON_ALIGN.INLINE_START,
  ...props
}: InputGroupAddonProps) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("button")) {
          return;
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      }}
      {...props}
    />
  );
}

function InputGroupButton({
  className,
  type = "button",
  variant = "ghost",
  size = INPUT_GROUP_BUTTON_SIZES.XS,
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      type={type}
      data-size={size}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

function InputGroupText({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "text-muted-foreground flex items-center gap-2 text-sm [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  );
}

function InputGroupInput({ className, ...props }: ComponentProps<"input">) {
  return (
    <Input
      data-slot="input-group-control"
      className={cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  );
}

function InputGroupTextarea({
  className,
  ...props
}: ComponentProps<"textarea">) {
  return (
    <Textarea
      data-slot="input-group-control"
      className={cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-2 shadow-none ring-0 focus-visible:ring-0 disabled:bg-transparent aria-invalid:ring-0 dark:bg-transparent dark:disabled:bg-transparent",
        className
      )}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupInput,
  InputGroupTextarea,
};
