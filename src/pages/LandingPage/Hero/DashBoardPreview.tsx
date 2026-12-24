import { useTranslation } from "react-i18next";

import { SummaryCard } from "./SummaryCard";

export function DashboardPreview() {
  const { t } = useTranslation("landing");

  return (
    <div className="mx-auto mt-12 max-w-5xl md:mt-16">
      <div className="rounded-2xl border bg-card/50 p-4 shadow-2xl backdrop-blur md:p-6">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />
          <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />
          <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />

          <span className="ml-3 text-xs text-muted-foreground">
            {t("dashboard.overview")}
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <SummaryCard
            description={t("dashboard.approvedCosts")}
            value="R$4.2M / R$6.0M"
            progress={70}
            footerText={t("dashboard.budgetProgress")}
          />

          <SummaryCard
            description={t("dashboard.capitalInjected")}
            value="R$3.5M"
            progress={58}
            footerText={t("dashboard.contributionsProgress")}
          />
        </div>
      </div>
    </div>
  );
}
