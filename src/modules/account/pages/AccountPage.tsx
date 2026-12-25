import { AppContent } from "@/components/layout/app/components/AppContent";
import { SubTabs, type SubTabItem } from "@/components/SubTabs";
import { useTranslation } from "react-i18next";
import { Outlet } from "react-router-dom";

export default function AccountPage() {
  const { t } = useTranslation("app");

  const tabs: SubTabItem[] = [
    { to: "profile", label: t("account.tabs.profile") },
    { to: "email", label: t("account.tabs.email") },
    { to: "password", label: t("account.tabs.password") },
    { to: "settings", label: t("account.tabs.settings") },
  ];

  return (
    <AppContent page="account">
      <SubTabs items={tabs} aria-label={t("account.title")} />
      <Outlet />
    </AppContent>
  );
}
