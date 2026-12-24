import { useTranslation } from "react-i18next";
import { ArrowRight, SquareArrowRightEnter } from "lucide-react";
import { Link } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";

export function HeroContent() {
  const { t } = useTranslation("landing");

  return (
    <div className="mx-auto max-w-3xl text-center">
      <h1 className="text-4xl font-bold tracking-tight text-balance md:text-6xl">
        {t("hero.title")} <br />
        <span className="bg-linear-to-r from-primary to-primary/50 bg-clip-text text-transparent">
          Skyline Ground
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
        {t("hero.description")}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 md:mt-10">
        <Link to="/register" className={buttonVariants({ size: "lg" })}>
          {t("hero.getStarted")} <ArrowRight />
        </Link>

        <Link
          to="/login"
          className={buttonVariants({ size: "lg", variant: "outline" })}
        >
          {t("hero.signIn")} <SquareArrowRightEnter />
        </Link>
      </div>
    </div>
  );
}
