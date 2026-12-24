import { Outlet } from "react-router-dom";

import { Brand } from "@/components/Brand";
import { AppNavigation } from "./components/AppNavigation";

export function AppLayout() {
  return (
    <div className="grid h-dvh grid-rows-[auto_minmax(0,1fr)_auto] overflow-hidden bg-background text-foreground md:grid-cols-[244px_minmax(0,1fr)] md:grid-rows-1">
      {/* Desktop sidebar */}
      <aside className="hidden flex-col gap-5 border-r border-border bg-card p-4 md:flex">
        <Brand />
        <AppNavigation orientation="vertical" />
      </aside>

      {/* Mobile header */}
      <header className="flex items-center border-b border-border bg-card px-4 py-3 md:hidden">
        <Brand />
      </header>

      {/* Main content */}
      <main className="min-h-0 min-w-0 overflow-y-auto">
        <div className="mx-auto w-full max-w-260 p-4 pb-7 md:p-8 md:pb-12">
          <Outlet />
        </div>
      </main>

      {/* Mobile bottom navigation */}
      <div className="border-t border-border bg-card px-1 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] md:hidden">
        <AppNavigation orientation="horizontal" />
      </div>
    </div>
  );
}
