import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const HomeContainer = () => {
  return (
    <div className="flex min-h-[calc(100vh-80px)] flex-col items-center justify-center p-6 text-center">
      <div className="max-w-3xl space-y-8">
        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tight lg:text-6xl">
            Welcome to <span className="text-primary">Central VN Estates</span>
          </h1>
          <p className="mx-auto max-w-[600px] text-xl text-slate-500">
            The premium real estate platform for Central Vietnam. Discover your
            dream home with modern technology and local expertise.
          </p>
        </div>

        <div className="flex items-center justify-center gap-4">
          <Button size="lg" className="h-12 px-8">
            Browse Properties
            <MoveRight className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline" size="lg" className="h-12 px-8">
            Contact Support
          </Button>
        </div>

        <div className="pt-12">
          <div className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-medium shadow-sm transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
            <span className="bg-primary mr-2 flex h-2 w-2 animate-pulse rounded-full" />
            New: UI Components moved to Storybook 🚀
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeContainer;
