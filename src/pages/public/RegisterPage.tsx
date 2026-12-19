import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";

export function RegisterPage() {
  const { t } = useTranslation("auth");

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: call auth service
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

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">{t("register.name.label")}</Label>
          <Input id="name" autoComplete="name" required />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">{t("register.email.label")}</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("register.email.placeholder")}
            required
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="password">{t("register.password.label")}</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password">
              {t("register.confirmPassword.label")}
            </Label>
            <Input
              id="confirm-password"
              type="password"
              autoComplete="new-password"
              required
            />
          </div>
        </div>

        <Button type="submit" className="w-full">
          {t("register.submit")}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        {t("register.hasAccount")}{" "}
        <Link
          to="/login"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {t("register.signIn")}
        </Link>
      </p>
    </div>
  );
}
