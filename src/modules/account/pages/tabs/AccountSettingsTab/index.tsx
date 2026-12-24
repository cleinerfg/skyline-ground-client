import { SubTabContent } from "@/components/SubTabs";
import { LanguageSelect } from "./components/LanguageSelect";
import { ThemeCard } from "./components/ThemeCard";

export default function AccountSettingsTab() {
  return (
    <SubTabContent>
      <LanguageSelect />
      <ThemeCard />
    </SubTabContent>
  );
}
