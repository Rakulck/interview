import { AppHeader } from "@/components/app-shell";
import { cn } from "@/lib/utils";

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-md bg-muted", className)} />;
}

export function ReturnWorkspaceSkeleton({
  taxpayer = "Return workspace",
  subtitle = "Preparing source trace"
}: {
  taxpayer?: string;
  subtitle?: string;
}) {
  return (
    <main className="min-h-screen bg-background">
      <AppHeader backHref="/returns" subtitle={subtitle} title="Trace" />
      <div className="grid min-h-[calc(100vh-56px)] grid-cols-[188px_minmax(500px,1fr)_minmax(380px,440px)] max-xl:grid-cols-[168px_minmax(460px,1fr)_380px] max-lg:grid-cols-1">
        <aside className="border-r bg-card px-3 py-4 max-lg:hidden">
          <SkeletonBlock className="h-3 w-16" />
          <div className="mt-5 space-y-3">
            <SkeletonBlock className="h-8 w-full" />
            <SkeletonBlock className="h-8 w-5/6" />
            <SkeletonBlock className="h-8 w-4/5" />
            <SkeletonBlock className="h-8 w-3/4" />
          </div>
          <div className="mt-8 rounded-lg border bg-background p-3">
            <SkeletonBlock className="h-3 w-24" />
            <SkeletonBlock className="mt-3 h-4 w-28" />
            <SkeletonBlock className="mt-4 h-1.5 w-full rounded-full" />
          </div>
        </aside>

        <section className="min-w-0 border-r bg-background p-5 max-lg:border-r-0">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <div className="text-xl font-semibold">{taxpayer}</div>
              <SkeletonBlock className="mt-2 h-4 w-72 max-w-full" />
            </div>
            <SkeletonBlock className="h-6 w-14" />
          </div>

          <div className="overflow-hidden rounded-lg border bg-card shadow-panel">
            <div className="grid grid-cols-[1fr_132px_112px] gap-4 border-b px-4 py-2">
              <SkeletonBlock className="h-3 w-12" />
              <SkeletonBlock className="ml-auto h-3 w-20" />
              <SkeletonBlock className="ml-auto h-3 w-14" />
            </div>
            {Array.from({ length: 5 }).map((_, index) => (
              <div className="grid grid-cols-[1fr_132px_112px] items-center gap-4 border-b px-4 py-4 last:border-b-0" key={index}>
                <div>
                  <SkeletonBlock className="h-4 w-44" />
                  <SkeletonBlock className="mt-2 h-3 w-64 max-w-full" />
                </div>
                <SkeletonBlock className="ml-auto h-4 w-20" />
                <SkeletonBlock className="ml-auto h-5 w-24" />
              </div>
            ))}
          </div>
        </section>

        <aside className="min-w-0 space-y-4 overflow-y-auto bg-background p-5">
          <div className="rounded-lg border bg-card p-4 shadow-panel">
            <div className="flex items-center justify-between">
              <div>
                <SkeletonBlock className="h-4 w-48" />
                <SkeletonBlock className="mt-2 h-3 w-32" />
              </div>
              <SkeletonBlock className="h-5 w-10" />
            </div>
            <div className="mt-4 rounded-lg border bg-zinc-100 p-4 tax-form-grid">
              <div className="mx-auto max-w-[520px] rounded-sm border bg-white p-4">
                <SkeletonBlock className="h-5 w-40" />
                <SkeletonBlock className="mt-3 h-3 w-56" />
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {Array.from({ length: 8 }).map((_, index) => (
                    <SkeletonBlock className="h-16 rounded-sm" key={index} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {Array.from({ length: 3 }).map((_, index) => (
            <div className="rounded-lg border bg-card p-4" key={index}>
              <SkeletonBlock className="h-4 w-28" />
              <SkeletonBlock className="mt-4 h-3 w-full" />
              <SkeletonBlock className="mt-3 h-3 w-5/6" />
              <SkeletonBlock className="mt-5 h-8 w-full" />
            </div>
          ))}
        </aside>
      </div>
    </main>
  );
}
