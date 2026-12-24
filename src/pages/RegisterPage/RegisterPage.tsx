import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

import { toast } from "@/components/ui/toast";
import { AuthContent } from "@/components/layout/public/components/AuthContent";
import { useRegister } from "@/modules/auth/hooks/useRegister";

import RegisterForm from "./RegisterForm";
import type { RegisterFormValues } from "./RegisterForm/registerForm.schema";

export function RegisterPage() {
  const { t } = useTranslation("auth");
  const navigate = useNavigate();

  const registerMutation = useRegister();

  async function handleSubmit(data: RegisterFormValues): Promise<void> {
    await registerMutation.mutateAsync(data);

    toast.add({
      type: "success",
      title: t("register.success.title"),
      description: t("register.success.description"),
      actionProps: {
        children: t("common.signIn"),
        onClick: () => navigate("/login"),
      },
    });
  }

  return (
    <AuthContent
      title={t("register.title")}
      description={t("register.description")}
      footerText={t("register.hasAccount")}
      footerLinkText={t("common.signIn")}
      footerTo="/login"
    >
      <RegisterForm onSubmit={handleSubmit} />
    </AuthContent>
  );
}
