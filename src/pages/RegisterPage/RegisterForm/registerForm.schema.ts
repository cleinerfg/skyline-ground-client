import { z } from "zod";
import { passwordSchema } from "@/shared/schema/password.schema";

export const registerFormSchema = z
  .object({
    name: z.string().min(1, "REQUIRED").max(255, "MAX_LENGTH_255"),
    email: z.email("INVALID_EMAIL").max(255, "MAX_LENGTH_255"),
    password: passwordSchema,
    confirmPassword: z.string().min(1, "REQUIRED"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "PASSWORDS_DO_NOT_MATCH",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
