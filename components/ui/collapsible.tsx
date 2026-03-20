"use client";

import { Collapsible as CollapsiblePrimitive } from "radix-ui";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { type CollapsibleProps } from "@/types/ui/collapsible";
import { cn } from "@/lib/utils";

function Collapsible({
  trigger,
  content,
  triggerClassName,
  contentClassName,
  open: openProp,
  defaultOpen,
  onOpenChange,
  className,
  ...props
}: CollapsibleProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen ?? false);
  const isControlled = openProp !== undefined;
  const isOpen = isControlled ? openProp : internalOpen;

  const handleOpenChange = (value: boolean) => {
    if (!isControlled) {
      setInternalOpen(value);
    }
    onOpenChange?.(value);
  };

  return (
    <CollapsiblePrimitive.Root
      data-slot="collapsible"
      open={isOpen}
      onOpenChange={handleOpenChange}
      className={cn("w-full", className)}
      {...props}
    >
      <CollapsiblePrimitive.CollapsibleTrigger
        asChild
        className={cn("w-full cursor-pointer", triggerClassName)}
      >
        {trigger}
      </CollapsiblePrimitive.CollapsibleTrigger>

      <AnimatePresence initial={false}>
        {isOpen && (
          <CollapsiblePrimitive.CollapsibleContent
            forceMount
            asChild
            className="overflow-hidden"
          >
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className={cn(contentClassName)}
            >
              {content}
            </motion.div>
          </CollapsiblePrimitive.CollapsibleContent>
        )}
      </AnimatePresence>
    </CollapsiblePrimitive.Root>
  );
}

export { Collapsible };
