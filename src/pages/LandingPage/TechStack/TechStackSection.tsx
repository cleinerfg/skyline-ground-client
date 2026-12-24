import { useTranslation } from "react-i18next";
import { Code2 } from "lucide-react";

import { Section, SectionHeader } from "../Section";
import { TechStackList } from "./TechStackList";

export function TechStackSection() {
  const { t } = useTranslation("landing");

  return (
    <Section id="stack">
      <SectionHeader
        badge={
          <>
            <Code2 className="mr-1 h-3 w-3" />
            {t("stack.badge")}
          </>
        }
        title={t("stack.title")}
        description={t("stack.description")}
      />

      <TechStackList />
    </Section>
  );
}
