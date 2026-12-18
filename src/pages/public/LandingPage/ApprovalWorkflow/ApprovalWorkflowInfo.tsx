import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const workflowFeatures = [
  "Pending, approved and rejected states",
  "Reviewer and review date stored on every entry",
  "Applies to costs and capital injections",
];

export function ApprovalWorkflowInfo() {
  return (
    <div>
      <div className="flex justify-center">
        <Badge variant="secondary">Approval workflow</Badge>
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
        Only reviewed numbers make it into your budget
      </h2>
      <p className="mt-4 text-muted-foreground">
        Every cost and capital injection starts as pending. A reviewer approves
        or rejects it, and the decision is recorded with who reviewed it and
        when.
      </p>
      <ul className="mt-6 space-y-3 text-sm">
        {workflowFeatures.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
