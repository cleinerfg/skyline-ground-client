import { useTranslation } from "react-i18next";
import { Building2, Layers, Wallet, Landmark } from "lucide-react";

import { Badge } from "@/components/ui/badge";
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
    <section id="features" className="w-full border-t bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary">{t("features.badge")}</Badge>

          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            {t("features.title")}
          </h2>

          <p className="mt-4 text-muted-foreground">
            {t("features.description")}
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
