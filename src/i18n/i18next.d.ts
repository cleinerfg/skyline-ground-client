import "i18next";

import type common from "./locales/en/common.json";
import type validation from "./locales/en/validation.json";
import type errors from "./locales/en/errors.json";
import type landing from "./locales/en/landing.json";
import type auth from "./locales/en/auth.json";
import type app from "./locales/en/app.json";

// English is the source of truth for keys: a missing or misspelled key
// in t("...") becomes a compile-time error.
declare module "i18next" {
  interface CustomTypeOptions {
    defaultNS: "common";
    resources: {
      common: typeof common;
      validation: typeof validation;
      errors: typeof errors;
      landing: typeof landing;
      auth: typeof auth;
      app: typeof app;
    };
  }
}
