import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

import type { AppPageKey } from "../config/appNavigation";

interface AppContentProps {
  page: AppPageKey;
  children: ReactNode;
}

export function AppContent({ page, children }: AppContentProps) {
  const { t } = useTranslation("app");

  return (
    <>
      <header>
        <h1 className="text-2xl font-bold tracking-tight md:text-[26px]">
          {t(`pages.${page}.title`)}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t(`pages.${page}.description`)}
        </p>
      </header>

      <div className="mt-6">{children}</div>
    </>
  );
}
