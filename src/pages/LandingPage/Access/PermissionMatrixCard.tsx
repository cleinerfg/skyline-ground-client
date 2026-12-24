import { useTranslation } from "react-i18next";
import { Check, Users, X } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Role = "owner" | "admin" | "contributor";

const ROLES: Role[] = ["owner", "admin", "contributor"];

const PERMISSIONS = [
  {
    label: "access.permissions.view-data",
    access: { owner: true, admin: true, contributor: true },
  },
  {
    label: "access.permissions.add-costs",
    access: { owner: true, admin: true, contributor: true },
  },
  {
    label: "access.permissions.review-approve",
    access: { owner: true, admin: true, contributor: false },
  },
  {
    label: "access.permissions.property-settings",
    access: { owner: true, admin: true, contributor: false },
  },
  {
    label: "access.permissions.project-settings",
    access: { owner: true, admin: true, contributor: false },
  },
  {
    label: "access.permissions.manage-member-roles",
    access: { owner: true, admin: false, contributor: false },
  },
] as const;

export function PermissionMatrixCard() {
  const { t } = useTranslation("landing");

  return (
    <Card className="w-full">
      <CardHeader className="px-4 sm:px-6">
        <CardTitle className="flex items-center gap-2 text-base">
          <Users className="h-4 w-4 text-primary" />
          {t("access.matrix.title")}
        </CardTitle>
      </CardHeader>

      <CardContent className="px-4 sm:px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_repeat(3,4rem)] gap-y-3 text-sm sm:grid-cols-[minmax(0,1fr)_repeat(3,7rem)]">
          <div />

          {ROLES.map((role) => (
            <div
              key={role}
              className="text-center text-[0.6875rem] font-medium text-muted-foreground sm:text-xs"
            >
              {t(`access.roles.${role}`)}
            </div>
          ))}

          {PERMISSIONS.map((permission) => (
            <div key={permission.label} className="contents">
              <div className="border-t pt-3 pr-2">{t(permission.label)}</div>

              {ROLES.map((role) => (
                <div
                  key={`${permission.label}-${role}`}
                  className="flex items-center justify-center border-t pt-3"
                >
                  {permission.access[role] ? (
                    <Check className="h-4 w-4 text-primary" />
                  ) : (
                    <X className="h-4 w-4 text-muted-foreground/40" />
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
