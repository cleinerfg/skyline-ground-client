import { useTranslation } from "react-i18next";
import { CheckCircle2 } from "lucide-react";

import { SectionHeader } from "../Section";

const workflowFeatures = ["pending", "review", "scope"] as const;

export function ApprovalWorkflowInfo() {
  const { t } = useTranslation("landing");

  return (
    <>
      <SectionHeader
        badge={t("features.badge")}
        title={t("approval.title")}
        description={t("approval.description")}
      />

      <ul className="mx-auto mt-10 w-fit max-w-full space-y-4 text-sm md:mt-12">
        {workflowFeatures.map((key) => (
          <li key={key} className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{t(`approval.features.${key}`)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
