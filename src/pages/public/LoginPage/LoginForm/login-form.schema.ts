import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.email("INVALID_EMAIL").max(255, "MAX_LENGTH_255"),
  password: z.string().min(1, "REQUIRED"),
});

export type LoginFormValues = z.infer<typeof loginFormSchema>;
