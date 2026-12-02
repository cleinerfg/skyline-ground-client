import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { CostReviewItem, type CostReview } from "./CostReviewItem";

interface CostReviewQueueCardProps {
  projectName: string;
  costs: CostReview[];
}

export function CostReviewQueueCard({
  projectName,
  costs,
}: CostReviewQueueCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Cost review queue</CardTitle>
        <CardDescription>{projectName}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {costs.map((cost) => (
          <CostReviewItem key={cost.name} cost={cost} />
        ))}
      </CardContent>
    </Card>
  );
}
