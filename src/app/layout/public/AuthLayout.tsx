import { Outlet } from "react-router-dom";
import { Quote } from "lucide-react";

import { PublicHeader } from "./components/PublicHeader";

export function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />

      <main className="flex flex-1 items-center justify-center p-4 sm:p-8">
        <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border bg-card shadow-lg lg:grid-cols-12">
          <aside className="hidden flex-col justify-center gap-4 border-r bg-muted/30 p-10 lg:col-span-5 lg:flex">
            <Quote className="size-6 text-primary" />
            <blockquote className="text-xl font-semibold leading-snug">
              &ldquo;Every project, every cost, and every construction step
              under control.&rdquo;
            </blockquote>
            <p className="text-xs text-muted-foreground">
              Manage your real estate projects from initial proposal to final
              delivery.
            </p>
          </aside>

          <section className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-7">
            <div className="mx-auto w-full max-w-sm">
              <Outlet />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
