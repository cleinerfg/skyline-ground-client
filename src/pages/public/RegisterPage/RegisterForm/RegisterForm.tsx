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

import {
  registerFormSchema,
  type RegisterFormValues,
} from "./register-form.schema";

interface RegisterFormProps {
  onSubmit: (data: RegisterFormValues) => void;
}

export function RegisterForm({ onSubmit }: RegisterFormProps) {
  const { t } = useTranslation("auth");

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  return (
    <Form form={form} onSubmit={onSubmit}>
      <FieldGroup>
        <FormTextField<RegisterFormValues>
          name="name"
          id="name"
          label={t("register.name.label")}
          autoComplete="name"
        />

        <FormTextField<RegisterFormValues>
          name="email"
          id="email"
          type="email"
          label={t("common.email.label")}
          placeholder={t("common.email.placeholder")}
          autoComplete="email"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <FormPasswordField<RegisterFormValues>
            name="password"
            id="password"
            label={t("common.password.label")}
            showLabel={t("common.password.show")}
            hideLabel={t("common.password.hide")}
            autoComplete="new-password"
          />

          <FormPasswordField<RegisterFormValues>
            name="confirmPassword"
            id="confirm-password"
            label={t("register.confirmPassword.label")}
            showLabel={t("register.confirmPassword.show")}
            hideLabel={t("register.confirmPassword.hide")}
            autoComplete="new-password"
          />
        </div>
      </FieldGroup>

      <FormSubmitButton
        label={t("register.submit")}
        submittingLabel={t("register.submitting")}
      />
    </Form>
  );
}
