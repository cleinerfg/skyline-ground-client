import { useTranslation } from "react-i18next";
import { ArrowRight, SquareArrowRightEnter } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export function HeroContent() {
  const { t } = useTranslation("landing");

  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-20 text-center">
      <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
        {t("hero.title")} <br />
        <span className="bg-linear-to-r from-primary to-primary/50 bg-clip-text text-transparent">
          Skyline Ground
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
        {t("hero.description")}
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button size="lg">
          <Link to="/register" className="flex items-center gap-1">
            {t("hero.getStarted")} <ArrowRight />
          </Link>
        </Button>

        <Button size="lg" variant="outline">
          <Link to="/login" className="flex items-center gap-1">
            {t("hero.signIn")} <SquareArrowRightEnter />
          </Link>
        </Button>
      </div>
    </div>
  );
}
