import { type ComponentProps, type ReactNode } from "react";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export interface BreadcrumbProps extends ComponentProps<"nav"> {
  items?: BreadcrumbItem[];
  separator?: ReactNode;
}

export interface BreadcrumbLinkProps extends ComponentProps<"a"> {
  asChild?: boolean;
}
