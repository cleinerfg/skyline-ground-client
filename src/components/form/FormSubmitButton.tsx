import type { ComponentProps } from "react";
import { useFormContext, useFormState } from "react-hook-form";

import { Button } from "@/components/ui/button.tsx";

interface FormSubmitButtonProps extends Omit<
  ComponentProps<typeof Button>,
  "type"
> {
  label: string;
  submittingLabel?: string;
}

export function FormSubmitButton({
  label,
  submittingLabel,
  className,
  disabled,
  ...props
}: FormSubmitButtonProps) {
  const { control } = useFormContext();
  const { isSubmitting } = useFormState({ control });

  return (
    <Button
      {...props}
      type="submit"
      disabled={disabled || isSubmitting}
      className={["w-full", className].filter(Boolean).join(" ")}
    >
      {isSubmitting && submittingLabel ? submittingLabel : label}
    </Button>
  );
}
