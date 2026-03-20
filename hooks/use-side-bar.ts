import { useContext } from "react";
import { SidebarContext } from "@/context/sidebar-context";
import { type SidebarContextProps } from "@/types/ui/sidebar";

export function useSidebar(): SidebarContextProps {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}
