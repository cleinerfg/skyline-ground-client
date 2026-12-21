import type { ComponentProps } from "react";
import type { FieldPath, FieldValues } from "react-hook-form";

import { Input } from "@/components/ui/input.tsx";

import { FormField } from "./FormField.tsx";

interface FormTextFieldProps<
  TFieldValues extends FieldValues,
  TName extends FieldPath<TFieldValues>,
> extends Omit<
  ComponentProps<typeof Input>,
  "name" | "defaultValue" | "value" | "onChange" | "onBlur"
> {
  name: TName;
  label: string;
  id: string;
}

export function FormTextField<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  name,
  label,
  id,
  type = "text",
  ...inputProps
}: FormTextFieldProps<TFieldValues, TName>) {
  return (
    <FormField<TFieldValues, TName> name={name} label={label} htmlFor={id}>
      {({ field, fieldState }) => (
        <Input
          {...inputProps}
          {...field}
          id={id}
          type={type}
          aria-invalid={fieldState.invalid}
        />
      )}
    </FormField>
  );
}
