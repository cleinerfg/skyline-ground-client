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
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Users className="h-4 w-4 text-primary" />
          {t("access.matrix.title")}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-4 gap-y-3 text-sm">
          <div />

          {ROLES.map((role) => (
            <div
              key={role}
              className="text-center text-xs font-medium text-muted-foreground"
            >
              {t(`access.roles.${role}`)}
            </div>
          ))}

          {PERMISSIONS.map((permission) => (
            <div key={permission.label} className="contents">
              <div className="border-t pt-3">{t(permission.label)}</div>

              {ROLES.map((role) => (
                <div
                  key={`${permission.label}-${role}`}
                  className="flex justify-center border-t pt-3"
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
