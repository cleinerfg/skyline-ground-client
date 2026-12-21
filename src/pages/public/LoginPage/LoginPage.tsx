import { useTranslation } from "react-i18next";

import { toast } from "@/components/ui/toast";
import { AuthContent } from "@/app/layout/public/components/AuthContent";
import LoginForm from "./LoginForm";
import type { LoginFormValues } from "./LoginForm/login-form.schema";

export function LoginPage() {
  const { t } = useTranslation("auth");

  function handleSubmit(data: LoginFormValues) {
    toast.add({
      title: "Test Submission",
      type: "info",
      description: (
        <pre className="overflow-x-auto text-xs">
          {JSON.stringify(data, null, 2)}
        </pre>
      ),
    });
  }

  return (
    <AuthContent
      title={t("login.title")}
      description={t("login.description")}
      footerText={t("login.noAccount")}
      footerLinkText={t("common.createAccount")}
      footerTo="/register"
    >
      <LoginForm onSubmit={handleSubmit} />
    </AuthContent>
  );
}
