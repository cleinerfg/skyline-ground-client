import axios from "axios";
import type { ComponentProps, ReactNode } from "react";
import {
  type FieldValues,
  FormProvider,
  type SubmitHandler,
  type UseFormReturn,
} from "react-hook-form";

interface FormProps<TFieldValues extends FieldValues> extends Omit<
  ComponentProps<"form">,
  "onSubmit"
> {
  form: UseFormReturn<TFieldValues>;
  onSubmit: SubmitHandler<TFieldValues>;
  children: ReactNode;
}

function ignoreApiError(error: unknown): void {
  // API errors are already handled by the MutationCache (toast).
  if (!axios.isAxiosError(error)) throw error;
}

export function Form<TFieldValues extends FieldValues>({
  form,
  onSubmit,
  children,
  className,
  ...props
}: FormProps<TFieldValues>) {
  const submit = form.handleSubmit(onSubmit);

  const handleFormSubmit: ComponentProps<"form">["onSubmit"] = (event) => {
    submit(event).catch(ignoreApiError);
  };

  return (
    <FormProvider {...form}>
      <form
        {...props}
        onSubmit={handleFormSubmit}
        className={["space-y-4", className].filter(Boolean).join(" ")}
      >
        {children}
      </form>
    </FormProvider>
  );
}
