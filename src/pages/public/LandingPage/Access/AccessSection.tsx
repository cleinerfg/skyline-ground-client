import { Badge } from "@/components/ui/badge";
import { PermissionMatrixCard } from "./PermissionMatrixCard";

export function AccessSection() {
  return (
    <section id="access" className="w-full border-t bg-muted/30 py-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-6 text-center">
        <Badge variant="secondary">Access</Badge>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          The right access for every person
        </h2>
        <p className="max-w-2xl text-muted-foreground">
          Every user can own projects and invite multiple members with specific
          roles. Permissions stay strictly scoped to each project: an Admin in
          one project can manage only that project, while acting as a standard
          member without special permissions in another.
        </p>
        <PermissionMatrixCard />
      </div>
    </section>
  );
}
