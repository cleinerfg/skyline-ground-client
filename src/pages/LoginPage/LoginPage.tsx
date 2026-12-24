import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { AuthContent } from "@/components/layout/public/components/AuthContent";
import { useLogin } from "@/modules/auth/hooks/useLogin";

import LoginForm from "./LoginForm";
import type { LoginFormValues } from "./LoginForm/loginForm.schema";

export function LoginPage() {
  const { t } = useTranslation("auth");
  const navigate = useNavigate();
  const loginMutation = useLogin();

  async function handleSubmit(data: LoginFormValues): Promise<void> {
    await loginMutation.mutateAsync(data, {
      onSuccess: () => {
        navigate("/app/explore");
      },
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
