import type { ReactNode } from "react";

export interface SubTabContentProps {
  children: ReactNode;
}

export function SubTabContent({ children }: SubTabContentProps) {
  return <div className="flex flex-col gap-4">{children}</div>;
}
