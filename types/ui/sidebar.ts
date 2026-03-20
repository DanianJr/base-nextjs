import { type ComponentProps, type ReactNode, type ElementType } from "react";
import { type VariantProps } from "class-variance-authority";
import type { TooltipProps } from "@/components/ui/tooltip";
import type {
  sidebarMenuButtonVariants,
  SIDEBAR_SIDE,
  SIDEBAR_VARIANT,
  SIDEBAR_COLLAPSIBLE,
  SIDEBAR_STATE,
} from "@/constants/ui/sidebar";

export type SidebarSide = (typeof SIDEBAR_SIDE)[keyof typeof SIDEBAR_SIDE];
export type SidebarVariant =
  (typeof SIDEBAR_VARIANT)[keyof typeof SIDEBAR_VARIANT];
export type SidebarCollapsible =
  (typeof SIDEBAR_COLLAPSIBLE)[keyof typeof SIDEBAR_COLLAPSIBLE];
export type SidebarState = (typeof SIDEBAR_STATE)[keyof typeof SIDEBAR_STATE];

export type SidebarItem = {
  label: string;
  icon?: ElementType;
  isActive?: boolean;
  href?: string;
  tooltip?: string | TooltipProps;
  subItems?: {
    label: string;
    href: string;
    isActive?: boolean;
  }[];
};

export type SidebarGroup = {
  label?: string;
  items: SidebarItem[];
};

export interface SidebarContextProps {
  state: SidebarState;
  open: boolean;
  setOpen: (open: boolean | ((open: boolean) => boolean)) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean | ((open: boolean) => boolean)) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
}

export interface SidebarProps extends ComponentProps<"div"> {
  side?: SidebarSide;
  variant?: SidebarVariant;
  collapsible?: SidebarCollapsible;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  groups?: SidebarGroup[];
  header?: ReactNode;
  footer?: ReactNode;
}

export interface SidebarMenuButtonProps
  extends
    ComponentProps<"button">,
    VariantProps<typeof sidebarMenuButtonVariants> {
  asChild?: boolean;
  isActive?: boolean;
  tooltip?: string | TooltipProps;
}
