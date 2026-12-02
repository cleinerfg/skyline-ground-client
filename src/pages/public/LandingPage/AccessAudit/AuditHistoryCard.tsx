import { History } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AuditHistoryItem, type HistoryItem } from "./AuditHistoryItem";

const DEFAULT_HISTORY: HistoryItem[] = [
  {
    id: "1",
    text: "Project status changed to Active",
    by: "Ana · Owner",
    time: "2h ago",
  },
  {
    id: "2",
    text: "Role updated: Carlos → Admin",
    by: "Ana · Owner",
    time: "Yesterday",
  },
  {
    id: "3",
    text: "Join request accepted",
    by: "Carlos · Admin",
    time: "2 days ago",
  },
];

interface AuditHistoryCardProps {
  history?: HistoryItem[];
}

export function AuditHistoryCard({
  history = DEFAULT_HISTORY,
}: AuditHistoryCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <History className="h-4 w-4 text-primary" />
          Audit history
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {history.map((item) => (
          <AuditHistoryItem key={item.id} item={item} />
        ))}
      </CardContent>
    </Card>
  );
}
