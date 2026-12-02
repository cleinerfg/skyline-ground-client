import { Check, Users, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type Role = "owner" | "admin" | "member";

interface RoleConfig {
  id: Role;
  label: string;
}

interface Permission {
  id: string;
  label: string;
  access: Record<Role, boolean>;
}

const ROLES: RoleConfig[] = [
  { id: "owner", label: "Owner" },
  { id: "admin", label: "Admin" },
  { id: "member", label: "Member" },
];

const PERMISSIONS: Permission[] = [
  {
    id: "view-data",
    label: "View project data",
    access: { owner: true, admin: true, member: true },
  },
  {
    id: "add-costs",
    label: "Add costs & capital",
    access: { owner: true, admin: true, member: true },
  },
  {
    id: "review-approve",
    label: "Review & approve",
    access: { owner: true, admin: true, member: false },
  },
  {
    id: "manage-members",
    label: "Manage members",
    access: { owner: true, admin: true, member: false },
  },
  {
    id: "project-settings",
    label: "Project settings",
    access: { owner: true, admin: false, member: false },
  },
];

export function PermissionMatrixCard() {
  return (
    <Card className="lg:col-span-3">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Users className="h-4 w-4 text-primary" />
          Project roles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-4 gap-y-3 text-sm">
          <div />
          {ROLES.map((role) => (
            <div
              key={role.id}
              className="text-center text-xs font-medium text-muted-foreground"
            >
              {role.label}
            </div>
          ))}
          {PERMISSIONS.map((row) => (
            <div key={row.id} className="contents">
              <div className="border-t pt-3">{row.label}</div>
              {ROLES.map((role) => (
                <div
                  key={`${row.id}-${role.id}`}
                  className="flex justify-center border-t pt-3"
                >
                  {row.access[role.id] ? (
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
