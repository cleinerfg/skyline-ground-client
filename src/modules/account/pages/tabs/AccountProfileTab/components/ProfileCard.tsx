import { LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatDate } from "@/shared/utils/date.utils";

interface ProfileCardProps {
  name: string;
  email: string;
  createdAt: string; // Iso Date
  onLogout: () => void;
  isLoggingOut?: boolean;
}

const getInitials = (name: string): string =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase();

export function ProfileCard({
  name,
  email,
  createdAt,
  onLogout,
  isLoggingOut = false,
}: ProfileCardProps) {
  const { t, i18n } = useTranslation("app");
  const locale = i18n.resolvedLanguage ?? i18n.language;

  const fields = [
    { label: t("account.profile.name"), value: name },
    { label: t("account.profile.email"), value: email },
    {
      label: t("account.profile.memberSince"),
      value: formatDate(createdAt, locale),
    },
  ];

  return (
    <Card className="max-w-md">
      <CardHeader className="flex flex-row items-center gap-3.5 space-y-0">
        <Avatar className="size-11">
          <AvatarFallback className="bg-secondary font-bold text-secondary-foreground">
            {getInitials(name)}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="min-w-0 truncate text-lg font-bold">
          {name}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <dl className="space-y-3">
          {fields.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="wrap-break-word font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>

      <CardFooter className="border-t pt-4">
        <Button
          type="button"
          variant="outline"
          className="border-destructive text-destructive hover:bg-destructive/10 hover:text-destructive focus-visible:ring-destructive/20"
          onClick={onLogout}
          disabled={isLoggingOut}
        >
          <LogOut aria-hidden="true" />
          {t("account.profile.logout")}
        </Button>
      </CardFooter>
    </Card>
  );
}
