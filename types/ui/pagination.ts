import { type ComponentProps } from "react";
import type { Button } from "@/components/ui/button";

export interface PaginationProps extends ComponentProps<"nav"> {
  page?: number;
  limit?: number;
  total?: number;
  onPageChange?: (page: number) => void;
  getPageHref?: (page: number) => string;
}

export type PaginationLinkProps = {
  isActive?: boolean;
} & Pick<ComponentProps<typeof Button>, "size" | "disabled"> &
  ComponentProps<"a">;

export interface PaginationNavProps extends PaginationLinkProps {
  text?: string;
}
