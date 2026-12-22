import { useTranslation } from "react-i18next";
import { NavLink } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import type { AppNavigationItem as NavigationItem } from "../config/appNavigation";

interface AppNavigationItemProps {
  item: NavigationItem;
  orientation: "vertical" | "horizontal";
}

const styles = {
  base: "rounded-lg text-muted-foreground hover:bg-accent hover:text-accent-foreground",
  vertical: {
    link: "h-10 w-full justify-start gap-3 px-3 font-medium",
    active: "bg-accent text-accent-foreground [&_svg]:text-primary",
    icon: "size-5",
  },
  horizontal: {
    link: "h-auto min-w-0 flex-col gap-1 px-1 py-1.5 text-xs font-semibold",
    active: "text-foreground [&_svg]:text-primary",
    icon: "size-5.5",
  },
};

export function AppNavigationItem({
  item,
  orientation,
}: AppNavigationItemProps) {
  const { t } = useTranslation("app");
  const style = styles[orientation];
  const Icon = item.icon;

  return (
    <NavLink
      to={item.href}
      className={({ isActive }) =>
        cn(
          buttonVariants({ variant: "ghost" }),
          styles.base,
          style.link,
          isActive && style.active,
        )
      }
    >
      <Icon className={style.icon} />
      <span className="truncate">{t(item.labelKey)}</span>
    </NavLink>
  );
}
