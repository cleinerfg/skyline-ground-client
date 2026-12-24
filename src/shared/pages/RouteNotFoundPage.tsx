import { CircleHelp } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";
import { tokenStorage } from "@/shared/auth/tokenStorage";

import { FeedbackPageLayout } from "./components/FeedbackPageLayout";

export default function RouteNotFoundPage() {
  const { t } = useTranslation();

  const hasToken = tokenStorage.hasToken();

  return (
    <FeedbackPageLayout>
      <div className="mb-2 grid size-24 place-items-center rounded-full bg-muted text-muted-foreground">
        <CircleHelp className="size-12" />
      </div>

      <h1 className="text-2xl font-semibold tracking-tight">
        {t("feedback.routeNotFound.title")}
      </h1>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {t("feedback.routeNotFound.description")}
      </p>

      <Link
        to={hasToken ? "/app/explore" : "/"}
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "mt-2 min-w-44",
        )}
      >
        {hasToken
          ? t("feedback.routeNotFound.authenticatedAction")
          : t("feedback.routeNotFound.unauthenticatedAction")}
      </Link>
    </FeedbackPageLayout>
  );
}
