import { Badge } from "@/components/ui/badge";
import { PermissionMatrixCard } from "./PermissionMatrixCard";
import { JoinRequestsCard } from "./JoinRequestsCard";
import { AuditHistoryCard } from "./AuditHistoryCard";

export function AccessAuditSection() {
  return (
    <section id="access" className="w-full bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary">Access & Audit</Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            The right access for every person
          </h2>
          <p className="mt-4 text-muted-foreground">
            Each member has a role per project. People can request to join, and
            every change is kept in the history.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-5">
          <PermissionMatrixCard />

          <div className="space-y-6 lg:col-span-2">
            <JoinRequestsCard />
            <AuditHistoryCard />
          </div>
        </div>
      </div>
    </section>
  );
}
