import { NavLink } from "react-router-dom";

import { cn } from "@/lib/utils";

interface SubTabLinkProps {
  to: string;
  label: string;
}

export function SubTabLink({ to, label }: SubTabLinkProps) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "relative flex items-center gap-2 whitespace-nowrap px-3.5 py-2.5 text-sm font-semibold transition-colors",
          "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
          isActive
            ? "text-foreground after:absolute after:inset-x-0 after:bottom-0 after:z-10 after:h-0.75 after:bg-primary"
            : "text-muted-foreground hover:text-foreground",
        )
      }
    >
      {label}
    </NavLink>
  );
}
