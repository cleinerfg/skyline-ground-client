import "i18next";

import type auth from "./locales/en/auth.json";
import type common from "./locales/en/common.json";
import type landing from "./locales/en/landing.json";
import type errors from "./locales/en/errors.json";
import type validation from "./locales/en/validation.json";

// English is the source of truth for keys: a missing or misspelled key
// in t("...") becomes a compile-time error.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: {
      common: typeof common;
      landing: typeof landing;
      auth: typeof auth;
      errors: typeof errors;
      validation: typeof validation;
    };
  }
}
