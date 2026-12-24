import { AlertCircle } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export function ErrorNotice() {
  const { t } = useTranslation();

  return (
    <Alert variant="destructive" className="max-w-md">
      <AlertCircle aria-hidden="true" className="size-4" />
      <AlertTitle>{t("errorNotice.title")}</AlertTitle>
      <AlertDescription className="sr-only">
        {t("errorNotice.description")}
      </AlertDescription>
    </Alert>
  );
}
