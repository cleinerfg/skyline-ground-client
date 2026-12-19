import { useTranslation } from "react-i18next";
import { Code2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TechStackList } from "./TechStackList";

export function TechStackSection() {
  const { t } = useTranslation("landing");

  return (
    <section id="stack" className="border-y py-16">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Badge variant="secondary">
          <Code2 className="mr-1 h-3 w-3" />
          {t("stack.badge")}
        </Badge>

        <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
          {t("stack.title")}
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          {t("stack.description")}
        </p>

        <TechStackList />
      </div>
    </section>
  );
}
