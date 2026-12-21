import { useTranslation } from "react-i18next";

import { toast } from "@/components/ui/toast";
import { AuthContent } from "@/app/layout/public/components/AuthContent";
import RegisterForm from "./RegisterForm";
import type { RegisterFormValues } from "./RegisterForm/register-form.schema";

export function RegisterPage() {
  const { t } = useTranslation("auth");

  function handleSubmit(data: RegisterFormValues) {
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
