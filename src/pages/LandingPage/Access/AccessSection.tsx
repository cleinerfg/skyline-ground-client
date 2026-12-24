import { useTranslation } from "react-i18next";

import { Section, SectionHeader } from "../Section";
import { PermissionMatrixCard } from "./PermissionMatrixCard";

export function AccessSection() {
  const { t } = useTranslation("landing");

  return (
    <Section id="access" muted>
      <SectionHeader
        badge={t("access.badge")}
        title={t("access.title")}
        description={t("access.description")}
      />

      <div className="mx-auto mt-10 max-w-4xl md:mt-12">
        <PermissionMatrixCard />
      </div>
    </Section>
  );
}
