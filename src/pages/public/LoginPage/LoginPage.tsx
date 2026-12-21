import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { toast } from "@/components/ui/toast";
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
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {t("login.title")}
        </h1>
        <p className="text-sm text-muted-foreground">
          {t("login.description")}
        </p>
      </div>

      <LoginForm onSubmit={handleSubmit} />

      <p className="text-center text-sm text-muted-foreground">
        {t("login.noAccount")}{" "}
        <Link
          to="/register"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("common.createAccount")}
        </Link>
      </p>
    </div>
  );
}
