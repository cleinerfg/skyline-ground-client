import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import resourcesToBackend from "i18next-resources-to-backend";
import { initReactI18next } from "react-i18next";

import {
  defaultNamespace,
  fallbackLanguage,
  languageStorageKey,
  supportedLanguages,
} from "./languages.ts";

// Loads locales/<language>/<namespace>.json on demand (one chunk per file).
const loadTranslations = resourcesToBackend(
  (language: string, namespace: string) =>
    import(`./locales/${language}/${namespace}.json`),
);

// Keeps <html lang="..."> in sync with the active language.
function syncHtmlLang(language: string) {
  document.documentElement.lang = language;
}

void i18n
  .use(LanguageDetector)
  .use(loadTranslations)
  .use(initReactI18next)
  .init({
    supportedLngs: supportedLanguages,
    fallbackLng: fallbackLanguage,

    // "common" is loaded upfront; other namespaces load when a component asks for them.
    defaultNS: defaultNamespace,
    ns: [defaultNamespace],

    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: languageStorageKey,
    },

    interpolation: { escapeValue: false }, // React already escapes values
  });

i18n.on("languageChanged", syncHtmlLang);

export default i18n;
