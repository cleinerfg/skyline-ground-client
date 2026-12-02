import { useState } from "react";
import { Check, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export type CostStatus = "Pending" | "Approved" | "Rejected";

export interface CostReview {
  name: string;
  meta: string;
  value: string;
  status: CostStatus;
}

interface CostReviewItemProps {
  cost: CostReview;
}

export function CostReviewItem({ cost: initialCost }: CostReviewItemProps) {
  const [cost, setCost] = useState<CostReview>(initialCost);

  function statusVariant(status: CostStatus) {
    switch (status) {
      case "Approved":
        return "default";
      case "Rejected":
        return "destructive";
      default:
        return "secondary";
    }
  }

  return (
    <div className="rounded-lg border bg-background p-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium">{cost.name}</p>
          <p className="text-xs text-muted-foreground">{cost.meta}</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold">{cost.value}</p>
          <Badge variant={statusVariant(cost.status)} className="mt-1">
            {cost.status}
          </Badge>
        </div>
      </div>

      {cost.status === "Pending" && (
        <div className="mt-3 flex gap-2">
          <Button
            size="sm"
            className="h-7"
            onClick={() => setCost({ ...cost, status: "Approved" })}
          >
            <Check className="mr-1 h-3.5 w-3.5" /> Approve
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-7"
            onClick={() => setCost({ ...cost, status: "Rejected" })}
          >
            <X className="mr-1 h-3.5 w-3.5" /> Reject
          </Button>
        </div>
      )}
    </div>
  );
}
