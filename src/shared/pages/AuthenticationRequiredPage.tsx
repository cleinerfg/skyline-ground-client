import { LockKeyhole } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

import { FeedbackPageLayout } from "./components/FeedbackPageLayout";

export default function AuthenticationRequiredPage() {
  const { t } = useTranslation();

  return (
    <FeedbackPageLayout>
      <div className="mb-2 grid size-24 place-items-center rounded-full bg-muted text-muted-foreground">
        <LockKeyhole className="size-12" />
      </div>

      <h1 className="text-2xl font-semibold tracking-tight">
        {t("feedback.requiredAuth.title")}
      </h1>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {t("feedback.requiredAuth.description")}
      </p>

      <Link
        to="/login"
        className={cn(
          buttonVariants({ variant: "default", size: "lg" }),
          "mt-2 min-w-44",
        )}
      >
        {t("feedback.requiredAuth.action")}
      </Link>
    </FeedbackPageLayout>
  );
}