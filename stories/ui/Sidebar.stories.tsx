import type { Meta, StoryObj } from "@storybook/react";
import {
  LayoutDashboard,
  User,
  Settings,
  Bell,
  Search,
  Home,
  MessageSquare,
} from "lucide-react";
import { Sidebar, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { SidebarProvider } from "@/context/sidebar-context";
import { Title } from "@/components/ui/title";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const meta: Meta<typeof Sidebar> = {
  title: "UI/Complex/Sidebar",
  component: Sidebar,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Sidebar>;

export const Default: Story = {
  args: {
    header: (
      <div className="flex h-12 items-center border-b px-4">
        <Title size="xl">Central Estates</Title>
      </div>
    ),
    groups: [
      {
        items: [
          {
            label: "Dashboard",
            icon: LayoutDashboard,
            isActive: true,
          },
          {
            label: "Properties",
            icon: Home,
          },
          {
            label: "Messages",
            icon: MessageSquare,
          },
        ],
      },
      {
        items: [
          {
            label: "Profile",
            icon: User,
          },
          {
            label: "Settings",
            icon: Settings,
          },
        ],
      },
    ],
    footer: (
      <div className="border-t p-4">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary flex size-8 items-center justify-center rounded-full text-xs font-bold">
            JD
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium">John Doe</p>
            <p className="truncate text-xs text-slate-500">john@example.com</p>
          </div>
        </div>
      </div>
    ),
  },
  render: (args) => (
    <SidebarProvider>
      <div className="flex h-[600px] w-full overflow-hidden rounded-xl border">
        <Sidebar {...args} />
        <SidebarInset className="flex flex-col bg-slate-50/10">
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-white/50 px-6 backdrop-blur-sm">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-4" />
            <div className="flex-1">
              <div className="relative max-w-sm">
                <Search className="absolute top-2.5 left-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="search"
                  placeholder="Search properties..."
                  className="focus:ring-primary/20 w-full rounded-lg border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm focus:ring-2 focus:outline-none"
                />
              </div>
            </div>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="size-5" />
              <span className="bg-primary absolute top-2 right-2 size-2 rounded-full border-2 border-white" />
            </Button>
          </header>
          <main className="flex-1 overflow-auto p-6">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="border-ring flex h-32 flex-col justify-between rounded-xl border bg-white p-4 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  Total Listings
                </p>
                <p className="text-3xl font-bold">128</p>
              </div>
              <div className="border-ring flex h-32 flex-col justify-between rounded-xl border bg-white p-4 shadow-sm">
                <p className="text-sm font-medium text-slate-500">
                  Views Today
                </p>
                <p className="text-3xl font-bold">2,451</p>
              </div>
              <div className="border-ring flex h-32 flex-col justify-between rounded-xl border bg-white p-4 shadow-sm">
                <p className="text-sm font-medium text-slate-500">New Leads</p>
                <p className="text-3xl font-bold">12</p>
              </div>
            </div>
            <div className="border-ring mt-8 flex h-[400px] flex-col items-center justify-center gap-4 rounded-2xl border bg-white p-6 text-slate-400 shadow-sm">
              <LayoutDashboard className="size-12 opacity-20" />
              <p>Main analytics content will appear here</p>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  ),
};
