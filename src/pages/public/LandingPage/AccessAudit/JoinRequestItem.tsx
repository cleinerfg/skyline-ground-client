import { Button } from "@/components/ui/button";

export interface JoinRequest {
  id: string;
  userName: string;
  projectName: string;
}

interface JoinRequestItemProps {
  request: JoinRequest;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
}

export function JoinRequestItem({
  request,
  onAccept,
  onReject,
}: JoinRequestItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border bg-background p-3 text-sm">
      <div>
        <p className="font-medium">{request.userName}</p>
        <p className="text-xs text-muted-foreground">
          wants to join {request.projectName}
        </p>
      </div>
      <div className="flex gap-2">
        <Button
          size="sm"
          className="h-7"
          onClick={() => onAccept?.(request.id)}
        >
          Accept
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="h-7"
          onClick={() => onReject?.(request.id)}
        >
          Reject
        </Button>
      </div>
    </div>
  );
}
