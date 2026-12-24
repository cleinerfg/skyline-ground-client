import { GlobeIcon } from "lucide-react";
import { useTranslation } from "react-i18next";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import { useLanguage } from "@/hooks/useLanguage";

export function LanguageSwitcher() {
  const { t } = useTranslation("common");
  const { currentLanguage, languageItems, changeLanguage } = useLanguage();

  return (
    <Select
      items={languageItems}
      value={currentLanguage}
      onValueChange={changeLanguage}
    >
      <SelectTrigger
        size="sm"
        aria-label={t("language.label")}
        className="w-fit gap-1.5 border-transparent bg-transparent shadow-none hover:bg-accent hover:text-accent-foreground"
      >
        <GlobeIcon className="size-4 shrink-0" />
        <SelectValue />
      </SelectTrigger>

      <SelectContent align="end" alignItemWithTrigger={false}>
        <SelectGroup>
          {languageItems.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
