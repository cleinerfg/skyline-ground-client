import { useTranslation } from "react-i18next";
import { Building2, Layers, Wallet, Landmark } from "lucide-react";

import { Section, SectionHeader } from "../Section";
import { FeatureCard } from "./FeatureCard";

export function FeaturesSection() {
  const { t } = useTranslation("landing");

  const features = [
    {
      icon: Building2,
      title: t("features.projectManagement.title"),
      description: t("features.projectManagement.description"),
    },
    {
      icon: Layers,
      title: t("features.propertyPortfolio.title"),
      description: t("features.propertyPortfolio.description"),
    },
    {
      icon: Wallet,
      title: t("features.multiLevelCosts.title"),
      description: t("features.multiLevelCosts.description"),
    },
    {
      icon: Landmark,
      title: t("features.capitalInjection.title"),
      description: t("features.capitalInjection.description"),
    },
  ];

  return (
    <Section id="features" muted>
      <SectionHeader
        badge={t("features.badge")}
        title={t("features.title")}
        description={t("features.description")}
      />

      <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2 md:mt-12 md:gap-6">
        {features.map((feature) => (
          <FeatureCard
            key={feature.title}
            title={feature.title}
            description={feature.description}
            icon={feature.icon}
          />
        ))}
      </div>
    </Section>
  );
}
