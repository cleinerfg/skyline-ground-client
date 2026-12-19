import { useTranslation } from "react-i18next";
import { CheckCircle2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";

const workflowFeatures = ["pending", "review", "scope"] as const;

export function ApprovalWorkflowInfo() {
  const { t } = useTranslation("landing");

  return (
    <div>
      <div className="flex justify-center">
        <Badge variant="secondary">{t("features.badge")}</Badge>
      </div>

      <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
        {t("approval.title")}
      </h2>

      <p className="mt-4 text-muted-foreground">{t("approval.description")}</p>

      <ul className="mt-6 space-y-3 text-sm">
        {workflowFeatures.map((key) => (
          <li key={key} className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{t(`approval.features.${key}`)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
