import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";

import {
  Form,
  FormSubmitButton,
  FormTextField,
} from "@/components/form/index.ts";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field.tsx";

import {
  updateEmailFormSchema,
  type UpdateEmailFormValues,
} from "./updateEmailForm.schema";

interface UpdateEmailFormProps {
  currentEmail: string;
  onSubmit: (data: UpdateEmailFormValues) => void;
}

export function UpdateEmailForm({
  currentEmail,
  onSubmit,
}: UpdateEmailFormProps) {
  const { t } = useTranslation("app");

  const form = useForm<UpdateEmailFormValues>({
    resolver: zodResolver(updateEmailFormSchema),
    defaultValues: {
      email: "",
    },
  });

  return (
    <Form form={form} onSubmit={onSubmit} className="max-w-sm">
      <FieldGroup>
        <Field>
          <FieldLabel>{t("account.updateEmail.current")}</FieldLabel>
          <p className="text-sm text-muted-foreground">{currentEmail}</p>
        </Field>

        <FormTextField<UpdateEmailFormValues>
          name="email"
          id="new-email"
          type="email"
          label={t("account.updateEmail.new")}
          placeholder={t("account.updateEmail.placeholder")}
          autoComplete="email"
        />
      </FieldGroup>

      <FormSubmitButton
        label={t("account.updateEmail.submit")}
        submittingLabel={t("account.updateEmail.submitting")}
      />
    </Form>
  );
}
