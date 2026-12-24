import { useTranslation } from "react-i18next";

import { useTheme } from "@/hooks/useTheme";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function ThemeCard() {
  const { t } = useTranslation();
  const { theme } = useTheme();

  return (
    <Card className="flex w-full max-w-md flex-row items-center justify-between gap-4">
      <CardHeader className="flex-1">
        <CardTitle>
          {t("theme.current", {
            current: t(`theme.options.${theme}`),
          })}
        </CardTitle>

        <CardDescription>{t("theme.description")}</CardDescription>
      </CardHeader>

      <CardContent className="flex items-center">
        <ThemeSwitcher />
      </CardContent>
    </Card>
  );
}
