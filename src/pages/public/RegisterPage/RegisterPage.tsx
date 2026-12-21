import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { toast } from "@/components/ui/toast";
import { RegisterForm } from "./RegisterForm/RegisterForm";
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
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {t("register.title")}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t("register.description")}
        </p>
      </div>

      <RegisterForm onSubmit={handleSubmit} />

      <p className="text-center text-sm text-muted-foreground">
        {t("register.hasAccount")}{" "}
        <Link
          to="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("common.signIn")}
        </Link>
      </p>
    </div>
  );
}
