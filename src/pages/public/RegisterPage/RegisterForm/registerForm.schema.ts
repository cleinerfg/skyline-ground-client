import { z } from "zod";

const PASSWORD_MIN_LENGTH = 8;

function hasSequentialCharacters(password: string): boolean {
  for (let i = 0; i < password.length - 2; i++) {
    const first = password.charCodeAt(i);
    const second = password.charCodeAt(i + 1);
    const third = password.charCodeAt(i + 2);

    const triple = password.slice(i, i + 3);

    if (/[^a-zA-Z0-9\s]/.test(triple)) continue;

    const ascending = second === first + 1 && third === second + 1;
    const descending = second === first - 1 && third === second - 1;

    if (ascending || descending) return true;
  }

  return false;
}

function hasRepeatingCharacters(password: string): boolean {
  for (let i = 0; i < password.length - 2; i++) {
    if (
      password[i] === password[i + 1] &&
      password[i + 1] === password[i + 2]
    ) {
      return true;
    }
  }

  return false;
}

export const registerFormSchema = z
  .object({
    name: z.string().min(1, "REQUIRED").max(255, "MAX_LENGTH_255"),

    email: z.email("INVALID_EMAIL").max(255, "MAX_LENGTH_255"),

    password: z
      .string()
      .min(1, "REQUIRED")
      .min(PASSWORD_MIN_LENGTH, "PASSWORD_TOO_SHORT")
      .regex(/^\S*$/, "PASSWORD_NO_WHITESPACE")
      .regex(/\p{Lu}/u, "PASSWORD_MUST_HAVE_UPPERCASE")
      .regex(/\p{Ll}/u, "PASSWORD_MUST_HAVE_LOWERCASE")
      .regex(/\p{Nd}/u, "PASSWORD_MUST_HAVE_NUMBER")
      .regex(/[^\p{L}\p{N}\s]/u, "PASSWORD_MUST_HAVE_SPECIAL_CHARACTER")
      .refine(
        (password) => !hasRepeatingCharacters(password),
        "PASSWORD_NO_REPEATING_CHARACTER",
      )
      .refine(
        (password) => !hasSequentialCharacters(password),
        "PASSWORD_NO_SEQUENTIAL_CHARACTER",
      ),

    confirmPassword: z.string().min(1, "REQUIRED"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "PASSWORDS_DO_NOT_MATCH",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
