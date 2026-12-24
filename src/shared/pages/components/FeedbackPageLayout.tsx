import type { ReactNode } from "react";

interface FeedbackPageLayoutProps {
  children: ReactNode;
}

export function FeedbackPageLayout({ children }: FeedbackPageLayoutProps) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-4 py-8 text-foreground">
      <section className="flex w-full max-w-md flex-col items-center gap-4 text-center">
        {children}
      </section>
    </main>
  );
}
