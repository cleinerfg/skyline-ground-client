export interface HistoryItem {
  id: string;
  text: string;
  by: string;
  time: string;
}

export function AuditHistoryItem({ item }: { item: HistoryItem }) {
  return (
    <div className="flex gap-3">
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
      <div>
        <p className="text-sm">{item.text}</p>
        <p className="text-xs text-muted-foreground">
          {item.by} · {item.time}
        </p>
      </div>
    </div>
  );
}
