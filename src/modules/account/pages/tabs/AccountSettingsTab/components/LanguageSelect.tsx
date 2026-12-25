import { useTranslation } from "react-i18next";

import { useLanguage } from "@/hooks/useLanguage";
import { Field, FieldLabel } from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function LanguageSelect() {
  const { t } = useTranslation();
  const { currentLanguage, languageItems, changeLanguage } = useLanguage();

  return (
    <Field className="w-full max-w-md">
      <FieldLabel htmlFor="language-select" className="text-muted-foreground">
        {t("language.label")}
      </FieldLabel>

      <Select
        items={languageItems}
        value={currentLanguage}
        onValueChange={changeLanguage}
      >
        <SelectTrigger id="language-select" className="w-full">
          <SelectValue />
        </SelectTrigger>

        <SelectContent align="start" alignItemWithTrigger={false}>
          <SelectGroup>
            {languageItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}
