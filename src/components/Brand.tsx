import { Building2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";

export function Brand() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  const to = pathname.startsWith("/app") ? "/app/explore" : "/";

  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 px-2"
      aria-label={t("brand.ariaLabel")}
    >
      <span className="grid size-7.5 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Building2 size={18} />
      </span>

      <span className="font-bold tracking-tight">Skyline Ground</span>
    </Link>
  );
}
