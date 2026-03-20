"use client";

import { type ComponentProps } from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { ChevronDownIcon, ChevronUpIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { type AccordionProps } from "@/types/ui/accordion";
import {
  ACCORDION_ANIMATIONS,
  ACCORDION_STYLES,
} from "@/constants/ui/accordion";

function Accordion({ className, items, children, ...props }: AccordionProps) {
  const content = items
    ? items.map((item, index) => (
        <AccordionItem
          key={item.value || `item-${index + 1}`}
          value={item.value || `item-${index + 1}`}
          className={item.className}
        >
          <AccordionTrigger className={item.triggerClassName}>
            {item.title}
          </AccordionTrigger>
          <AccordionContent className={item.contentClassName}>
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))
    : children;

  return (
    <AccordionPrimitive.Root
      data-slot="accordion"
      className={cn("flex w-full flex-col", className)}
      {...props}
    >
      {content}
    </AccordionPrimitive.Root>
  );
}

function AccordionItem({
  className,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot="accordion-item"
      className={cn("border-ring not-last:border-b", className)}
      {...props}
    />
  );
}

function AccordionTrigger({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        data-slot="accordion-trigger"
        className={cn(
          "group/accordion-trigger **:data-[slot=accordion-trigger-icon]:text-muted-foreground relative **:data-[slot=accordion-trigger-icon]:ml-auto **:data-[slot=accordion-trigger-icon]:size-4",
          ACCORDION_STYLES.TRIGGER.DEFAULT,
          className
        )}
        {...props}
      >
        {children}
        <ChevronDownIcon
          data-slot="accordion-trigger-icon"
          className={cn(
            ACCORDION_STYLES.TRIGGER.ICON,
            "group-aria-expanded/accordion-trigger:hidden"
          )}
        />
        <ChevronUpIcon
          data-slot="accordion-trigger-icon"
          className={cn(
            ACCORDION_STYLES.TRIGGER.ICON,
            "hidden group-aria-expanded/accordion-trigger:inline"
          )}
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content
      data-slot="accordion-content"
      className={cn(
        ACCORDION_STYLES.CONTENT.WRAPPER,
        `data-open:${ACCORDION_ANIMATIONS.DOWN} data-closed:${ACCORDION_ANIMATIONS.UP}`
      )}
      {...props}
    >
      <div className={cn(ACCORDION_STYLES.CONTENT.INNER, className)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
