import { useTranslation } from "react-i18next";

import { supportedLanguages } from "@/i18n/languages";

export function useLanguage() {
  const { t, i18n } = useTranslation();

   // resolvedLanguage is the language actually in use (already narrowed to a
  // supported one); the fallback only covers the first render before init ends.
  const currentLanguage =
    supportedLanguages.find((language) => language === i18n.resolvedLanguage) ??
    supportedLanguages[0];

  const languageItems = supportedLanguages.map((language) => ({
    value: language,
    label: t(`language.options.${language}`),
  }));

  function changeLanguage(value: string | null) {
    const nextLanguage = supportedLanguages.find(
      (language) => language === value,
    );

    if (nextLanguage) {
      void i18n.changeLanguage(nextLanguage);
    }
  }

  return { currentLanguage, languageItems, changeLanguage };
}