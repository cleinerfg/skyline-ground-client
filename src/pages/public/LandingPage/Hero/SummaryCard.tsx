import { Progress } from "../../../../components/ui/progress";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";

interface SummaryCardProps {
  description: string;
  value: string;
  progress: number;
  footerText: string;
}

export function SummaryCard({
  description,
  value,
  progress,
  footerText,
}: SummaryCardProps) {
  const clampProgress = Math.min(Math.max(progress, 0), 100);

  return (
    <Card className="justify-between">
      <CardHeader className="pb-2">
        <CardDescription>{description}</CardDescription>
        <CardTitle className="text-2xl">{value}</CardTitle>
      </CardHeader>

      <CardContent>
        <Progress value={clampProgress} className="h-2" />
        <p className="mt-2 text-xs text-muted-foreground">{footerText}</p>
      </CardContent>
    </Card>
  );
}
