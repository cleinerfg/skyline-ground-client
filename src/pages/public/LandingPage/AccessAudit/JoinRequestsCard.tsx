import { UserPlus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { JoinRequestItem, type JoinRequest } from "./JoinRequestItem";

const DEFAULT_REQUESTS: JoinRequest[] = [
  {
    id: "req-1",
    userName: "Marina Souza",
    projectName: "Horizon Towers",
  },
];

interface JoinRequestsCardProps {
  requests?: JoinRequest[];
}

export function JoinRequestsCard({
  requests = DEFAULT_REQUESTS,
}: JoinRequestsCardProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <UserPlus className="h-4 w-4 text-primary" />
          Join requests
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {requests.map((request) => (
          <JoinRequestItem key={request.id} request={request} />
        ))}
      </CardContent>
    </Card>
  );
}
