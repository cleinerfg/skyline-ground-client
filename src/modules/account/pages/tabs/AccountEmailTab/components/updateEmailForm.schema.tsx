import { z } from "zod";

export const updateEmailFormSchema = z.object({
  email: z.email("INVALID_EMAIL").max(255, "MAX_LENGTH_255"),
});

export type UpdateEmailFormValues = z.infer<typeof updateEmailFormSchema>;
