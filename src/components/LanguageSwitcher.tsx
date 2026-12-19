import { ChevronDownIcon, GlobeIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button.tsx";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";
import { supportedLanguages } from "@/i18n/languages";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation("common");

  // resolvedLanguage is the language actually in use (already narrowed to a
  // supported one); the fallback only covers the first render before init ends.
  const currentLanguage =
    supportedLanguages.find((language) => language === i18n.resolvedLanguage) ??
    supportedLanguages[0];

  function handleChange(value: string) {
    const nextLanguage = supportedLanguages.find(
      (language) => language === value,
    );

    if (nextLanguage) {
      void i18n.changeLanguage(nextLanguage);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="ghost" size="sm" aria-label={t("language.label")} />
        }
      >
        <GlobeIcon />
        {t(`language.name.${currentLanguage}`)}
        <ChevronDownIcon />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-max min-w-(--anchor-width)">
        <DropdownMenuRadioGroup
          value={currentLanguage}
          onValueChange={handleChange}
        >
          {supportedLanguages.map((language) => (
            <DropdownMenuRadioItem
              key={language}
              value={language}
              className="whitespace-nowrap"
            >
              {t(`language.name.${language}`)}
            </DropdownMenuRadioItem>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
