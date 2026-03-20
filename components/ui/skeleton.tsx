import { type ComponentProps } from "react";
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-shimmer rounded-md bg-slate-200 bg-linear-to-r from-slate-200 via-slate-100/50 to-slate-200 bg-size-[200%_100%]",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
