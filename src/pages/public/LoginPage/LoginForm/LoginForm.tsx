import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import {
  Form,
  FormPasswordField,
  FormSubmitButton,
  FormTextField,
} from "@/components/form/index.ts";
import { FieldGroup } from "@/components/ui/field.tsx";

import { loginFormSchema, type LoginFormValues } from "./loginForm.schema";

interface LoginFormProps {
  onSubmit: (data: LoginFormValues) => void;
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  const { t } = useTranslation("auth");

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <Form form={form} onSubmit={onSubmit}>
      <FieldGroup>
        <FormTextField<LoginFormValues>
          name="email"
          id="email"
          type="email"
          label={t("common.email.label")}
          placeholder={t("common.email.placeholder")}
          autoComplete="email"
        />

        <FormPasswordField<LoginFormValues>
          name="password"
          id="password"
          label={t("common.password.label")}
          showLabel={t("common.password.show")}
          hideLabel={t("common.password.hide")}
          autoComplete="current-password"
        />
      </FieldGroup>

      <FormSubmitButton
        label={t("login.submit")}
        submittingLabel={t("login.submitting")}
      />
    </Form>
  );
}
