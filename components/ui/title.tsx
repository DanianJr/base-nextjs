import { Slot } from "radix-ui";
import { cn } from "@/lib/utils";
import { titleVariants, TITLE_SIZES } from "@/constants/ui/title";
import { type TitleProps } from "@/types/ui/title";

function Title({
  className,
  size = TITLE_SIZES.DEFAULT,
  asChild = false,
  text,
  children,
  ...props
}: TitleProps) {
  const Comp = asChild ? Slot.Root : "h2";

  return (
    <Comp
      data-slot="title"
      data-size={size}
      className={cn(titleVariants({ size }), className)}
      {...props}
    >
      {text || children}
    </Comp>
  );
}

export { Title, titleVariants };
