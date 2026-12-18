import { useTranslation } from "react-i18next";

import { Badge } from "@/components/ui/badge";
import { PermissionMatrixCard } from "./PermissionMatrixCard";

export function AccessSection() {
  const { t } = useTranslation("landing");

  return (
    <section id="access" className="w-full border-t bg-muted/30 py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <Badge variant="secondary">{t("access.badge")}</Badge>

        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          {t("access.title")}
        </h2>

        <p className="max-w-2xl text-muted-foreground">
          {t("access.description")}
        </p>

        <PermissionMatrixCard />
      </div>
    </section>
  );
}
