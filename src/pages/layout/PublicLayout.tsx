import { Outlet } from "react-router-dom";

import { PublicFooter } from "@/pages/layout/components/PublicFooter";
import { PublicHeader } from "@/pages/layout/components/PublicHeader";

export function PublicLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <PublicHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
