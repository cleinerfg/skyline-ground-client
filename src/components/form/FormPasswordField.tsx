import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";

import { FormField } from "./FormField.tsx";

interface FormPasswordFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> {
  name: TName;
  label: string;
  id: string;
  autoComplete?: string;
}

export function FormPasswordField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  id,
  autoComplete,
}: FormPasswordFieldProps<TFieldValues, TName>) {
  const { t } = useTranslation("auth");
  const [visible, setVisible] = useState(false);

  return (
    <FormField<TFieldValues, TName> name={name} label={label} htmlFor={id}>
      {({ field, fieldState }) => (
        <div className="relative">
          <Input
            {...field}
            id={id}
            type={visible ? "text" : "password"}
            autoComplete={autoComplete}
            aria-invalid={fieldState.invalid}
            className="pr-10"
          />

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute top-0 right-0 h-full w-10 text-muted-foreground hover:bg-transparent"
            onClick={() => setVisible((prev) => !prev)}
            aria-label={
              visible ? t("common.password.hide") : t("common.password.show")
            }
            aria-pressed={visible}
            tabIndex={-1}
          >
            {visible ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      )}
    </FormField>
  );
}
