export const supportedLanguages = ["en", "pt-BR"] as const;
export type SupportedLanguage = (typeof supportedLanguages)[number];

export const fallbackLanguage: SupportedLanguage = "en";
export const defaultNamespace = "common";
export const languageStorageKey = "skyline.language";
