import { Clock3, FileCheck2, Inbox, ListFilter, TriangleAlert } from "lucide-react";
import { AppHeader } from "@/components/app-shell";
import { ReviewNavigation } from "@/components/review-navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { returns } from "@/lib/mock-data";

const buckets = [
  { label: "Needs attention", icon: TriangleAlert },
  { label: "Ready to review", icon: FileCheck2 },
  { label: "Waiting", icon: Clock3 },
  { label: "All returns", icon: Inbox }
] as const;

export function ReturnsDashboard() {
  const visibleReturns = returns;

  return (
    <main className="min-h-screen bg-background">
      <AppHeader title="Trace" subtitle="Return review queue" />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-5">
        <section className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-normal">Work queue</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Prioritized returns with AI review signals and document status.
            </p>
          </div>
          <Button variant="outline">
            <ListFilter />
            Filter
          </Button>
        </section>

        <section className="grid gap-3 md:grid-cols-4">
          {buckets.map((bucket) => {
            const count =
              bucket.label === "All returns"
                ? returns.length
                : returns.filter((taxReturn) => taxReturn.statusGroup === bucket.label).length;
            const Icon = bucket.icon;

            return (
              <div key={bucket.label} className="rounded-lg border bg-card p-4 shadow-panel">
                <div className="flex items-center justify-between">
                  <Icon className="size-4 text-muted-foreground" />
                  <span className="text-xl font-semibold">{count}</span>
                </div>
                <div className="mt-3 text-sm font-medium">{bucket.label}</div>
              </div>
            );
          })}
        </section>

        <section className="overflow-hidden rounded-lg border bg-card shadow-panel">
          <div className="grid grid-cols-[1.2fr_1fr_120px_120px] border-b px-4 py-2 text-xs font-medium text-muted-foreground">
            <div>Return</div>
            <div>AI signal</div>
            <div>Due</div>
            <div className="text-right">Action</div>
          </div>
          {visibleReturns.map((taxReturn) => {
            const reviewable = taxReturn.id !== "acme-llc";
            return (
              <div
                className="grid grid-cols-[1.2fr_1fr_120px_120px] items-center border-b px-4 py-3 last:border-b-0 hover:bg-muted/45"
                key={taxReturn.id}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <div className="truncate text-sm font-semibold">{taxReturn.taxpayer}</div>
                    <Badge
                      variant={
                        taxReturn.priority === "High priority"
                          ? "warning"
                          : taxReturn.priority === "Waiting"
                            ? "missing"
                            : "neutral"
                      }
                    >
                      {taxReturn.priority}
                    </Badge>
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">{taxReturn.type}</div>
                </div>
                <div className="min-w-0 pr-4">
                  <div className="truncate text-sm">{taxReturn.summary}</div>
                  <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
                    <div className="h-full rounded-full bg-foreground" style={{ width: `${taxReturn.progress}%` }} />
                  </div>
                </div>
                <div className="text-sm text-muted-foreground">{taxReturn.dueDate}</div>
                <div className="flex justify-end">
                  {reviewable ? (
                    <ReviewNavigation href={`/returns/${taxReturn.id}`} taxpayer={taxReturn.taxpayer} />
                  ) : (
                    <Button disabled size="sm" variant="outline">
                      Waiting
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
