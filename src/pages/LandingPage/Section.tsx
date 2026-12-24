import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  muted?: boolean;
  className?: string;
  children: ReactNode;
}

export function Section({ id, muted, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "w-full scroll-mt-16 py-16 md:py-24",
        muted && "border-y bg-muted/30",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );
}

interface SectionHeaderProps {
  badge: ReactNode;
  title: string;
  description: string;
}

export function SectionHeader({
  badge,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Badge variant="secondary">{badge}</Badge>

      <h2 className="mt-4 text-3xl font-bold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-muted-foreground">{description}</p>
    </div>
  );
}
