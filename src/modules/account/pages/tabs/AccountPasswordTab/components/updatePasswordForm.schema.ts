import { z } from "zod";

import { passwordSchema } from "@/shared/schema/password.schema";

export const updatePasswordFormSchema = z
  .object({
    currentPassword: z.string().min(1, "REQUIRED"),
    newPassword: passwordSchema,
    confirmPassword: z.string().min(1, "REQUIRED"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "PASSWORDS_DO_NOT_MATCH",
    path: ["confirmPassword"],
  });

export type UpdatePasswordFormValues = z.infer<typeof updatePasswordFormSchema>;
