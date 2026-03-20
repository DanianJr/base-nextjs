import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";
import { badgeVariants, BADGE_VARIANTS } from "@/constants/ui/badge";
import { type BadgeProps } from "@/types/ui/badge";

function Badge({
  className,
  variant = BADGE_VARIANTS.DEFAULT,
  asChild = false,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
