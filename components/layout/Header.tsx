import { SidebarTrigger } from "@/components/ui/sidebar";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-between border-b border-slate-200 bg-white/80 px-6 py-4 backdrop-blur-md lg:px-20 dark:border-slate-800 dark:bg-[#0f172a]/80">
      <div className="flex items-center gap-3">
        <SidebarTrigger className="md:hidden" />
        <button className="flex items-center gap-2 text-[#1173d4]">
          <h2 className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
            Central VN Estates
          </h2>
        </button>
      </div>
    </header>
  );
};
