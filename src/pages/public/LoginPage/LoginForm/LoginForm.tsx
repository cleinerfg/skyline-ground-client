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
  const { t: tAuth } = useTranslation("auth");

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
          label={tAuth("common.email.label")}
          placeholder={tAuth("common.email.placeholder")}
          autoComplete="email"
        />

        <FormPasswordField<LoginFormValues>
          name="password"
          id="password"
          label={tAuth("common.password.label")}
          showLabel={tAuth("common.password.show")}
          hideLabel={tAuth("common.password.hide")}
          autoComplete="current-password"
        />
      </FieldGroup>

      <FormSubmitButton label={tAuth("login.submit")} />
    </Form>
  );
}
