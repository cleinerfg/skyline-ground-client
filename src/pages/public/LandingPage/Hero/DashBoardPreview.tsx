import { SummaryCard } from "./SummaryCard";

export function DashboardPreview() {
  return (
    <div className="relative mx-auto max-w-5xl px-6">
      <div className="rounded-2xl border bg-card/50 p-4 shadow-2xl backdrop-blur md:p-6">
        <div className="mb-4 flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />
          <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />
          <span className="h-3 w-3 rounded-full bg-muted-foreground/30" />

          <span className="ml-3 text-xs text-muted-foreground">Overview</span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <SummaryCard
            description="Approved costs"
            value="$4.2M / $6.0M"
            progress={70}
            footerText="70% of budget"
          />

          <SummaryCard
            description="Capital injected"
            value="$3.5M"
            progress={58}
            footerText="58% of planned contributions"
          />

          <SummaryCard
            description="Construction progress"
            value="Step 6 of 10"
            progress={60}
            footerText="Structure · active"
          />
        </div>
      </div>
    </div>
  );
}
