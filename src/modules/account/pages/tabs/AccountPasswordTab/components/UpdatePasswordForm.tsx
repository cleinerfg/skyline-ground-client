import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import {
  Form,
  FormPasswordField,
  FormSubmitButton,
} from "@/components/form/index.ts";
import { FieldGroup } from "@/components/ui/field.tsx";

import {
  updatePasswordFormSchema,
  type UpdatePasswordFormValues,
} from "./updatePasswordForm.schema";

interface UpdatePasswordFormProps {
  onSubmit: (data: UpdatePasswordFormValues) => void | Promise<void>;
}

export function UpdatePasswordForm({ onSubmit }: UpdatePasswordFormProps) {
  const { t } = useTranslation("app");

  const form = useForm<UpdatePasswordFormValues>({
    resolver: zodResolver(updatePasswordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
  });

  return (
    <Form form={form} onSubmit={onSubmit} className="max-w-sm">
      <FieldGroup>
        <FormPasswordField<UpdatePasswordFormValues>
          name="currentPassword"
          id="current-password"
          label={t("account.updatePassword.current")}
          autoComplete="current-password"
        />

        <FormPasswordField<UpdatePasswordFormValues>
          name="newPassword"
          id="new-password"
          label={t("account.updatePassword.new")}
          autoComplete="new-password"
        />

        <FormPasswordField<UpdatePasswordFormValues>
          name="confirmPassword"
          id="confirm-password"
          label={t("account.updatePassword.confirm")}
          autoComplete="new-password"
        />
      </FieldGroup>

      <FormSubmitButton
        label={t("account.updatePassword.submit")}
        submittingLabel={t("account.updatePassword.submitting")}
      />
    </Form>
  );
}
