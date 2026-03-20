import { type ComponentProps } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  type PaginationProps,
  type PaginationLinkProps,
  type PaginationNavProps,
} from "@/types/ui/pagination";
import { PAGINATION_SIZES, PAGINATION_CONFIG } from "@/constants/ui/pagination";

function Pagination({
  className,
  page,
  limit,
  total,
  onPageChange,
  getPageHref,
  ...props
}: PaginationProps) {
  const totalPages =
    page !== undefined && limit !== undefined && total !== undefined
      ? Math.ceil(total / limit)
      : 0;

  if (totalPages <= 0) {
    return (
      <nav
        role="navigation"
        aria-label="pagination"
        data-slot="pagination"
        className={cn("mx-auto flex w-full justify-center", className)}
        {...props}
      >
        {props.children}
      </nav>
    );
  }

  const currentPage = page || 1;

  const getPages = () => {
    const pages: (number | "ellipsis")[] = [];
    const maxVisible = PAGINATION_CONFIG.MAX_VISIBLE_PAGES;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("ellipsis");

      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);

      for (let i = start; i <= end; i++) {
        if (!pages.includes(i)) pages.push(i);
      }

      if (currentPage < totalPages - 2) pages.push("ellipsis");
      if (!pages.includes(totalPages)) pages.push(totalPages);
    }
    return pages;
  };

  const pages = getPages();

  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    >
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={currentPage > 1 ? getPageHref?.(currentPage - 1) : undefined}
            onClick={(e) => {
              if (currentPage > 1) {
                if (onPageChange) {
                  e.preventDefault();
                  onPageChange(currentPage - 1);
                }
              } else {
                e.preventDefault();
              }
            }}
            disabled={currentPage <= 1}
          />
        </PaginationItem>

        {pages.map((p, i) => {
          const key = `page-${p}-${i}`;
          return (
            <PaginationItem key={key}>
              {p === "ellipsis" ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink
                  href={getPageHref?.(p)}
                  isActive={p === currentPage}
                  onClick={(e) => {
                    if (onPageChange) {
                      e.preventDefault();
                      onPageChange(p);
                    }
                  }}
                >
                  {p}
                </PaginationLink>
              )}
            </PaginationItem>
          );
        })}

        <PaginationItem>
          <PaginationNext
            href={
              currentPage < totalPages
                ? getPageHref?.(currentPage + 1)
                : undefined
            }
            onClick={(e) => {
              if (currentPage < totalPages) {
                if (onPageChange) {
                  e.preventDefault();
                  onPageChange(currentPage + 1);
                }
              } else {
                e.preventDefault();
              }
            }}
            disabled={currentPage >= totalPages}
          />
        </PaginationItem>
      </PaginationContent>
    </nav>
  );
}

function PaginationContent({ className, ...props }: ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  );
}

function PaginationItem({ ...props }: ComponentProps<"li">) {
  return <li data-slot="pagination-item" {...props} />;
}

function PaginationLink({
  className,
  isActive,
  size = PAGINATION_SIZES.ICON,
  disabled,
  ...props
}: PaginationLinkProps) {
  return (
    <Button
      asChild
      variant="ghost"
      size={size}
      disabled={disabled}
      className={cn(
        "border-input bg-light size-8 border transition-all",
        isActive
          ? "bg-primary border-primary text-light hover:bg-primary/90 hover:text-light"
          : "hover:bg-muted hover:text-foreground",
        disabled && "text-ring",
        className
      )}
    >
      <a
        aria-current={isActive ? "page" : undefined}
        data-slot="pagination-link"
        data-active={isActive}
        {...props}
      />
    </Button>
  );
}

function PaginationPrevious({
  className,
  text = "",
  ...props
}: PaginationNavProps) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      size={PAGINATION_SIZES.DEFAULT}
      className={cn("p-0", className)}
      {...props}
    >
      <ChevronLeftIcon data-icon="inline-start" />
      <span className="hidden sm:block">{text}</span>
    </PaginationLink>
  );
}

function PaginationNext({
  className,
  text = "",
  ...props
}: PaginationNavProps) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      size={PAGINATION_SIZES.DEFAULT}
      className={cn("p-0", className)}
      {...props}
    >
      <span className="hidden sm:block">{text}</span>
      <ChevronRightIcon data-icon="inline-end" />
    </PaginationLink>
  );
}

function PaginationEllipsis({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-8 items-center justify-center [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      <MoreHorizontalIcon />
      <span className="sr-only">More pages</span>
    </span>
  );
}

export { Pagination };
