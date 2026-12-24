import { useTranslation } from "react-i18next";

import { appNavigation } from "../config/appNavigation";
import { AppNavigationItem } from "./AppNavigationItem";

interface AppNavigationProps {
  orientation: "vertical" | "horizontal";
}

export function AppNavigation({ orientation }: AppNavigationProps) {
  const { t } = useTranslation("app");

  const isHorizontal = orientation === "horizontal";

  return (
    <nav
      aria-label={t("navigation.ariaLabel")}
      className={
        isHorizontal ? "grid grid-cols-4 gap-1" : "flex flex-col gap-0.5"
      }
    >
      {appNavigation.map((item) => (
        <AppNavigationItem
          key={item.href}
          item={item}
          orientation={orientation}
        />
      ))}
    </nav>
  );
}
