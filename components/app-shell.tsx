import Link from "next/link";
import { ArrowLeft, Search, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AppHeader({
  title,
  subtitle,
  backHref
}: {
  title: string;
  subtitle?: string;
  backHref?: string;
}) {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/95">
      <div className="flex h-14 items-center justify-between gap-4 px-5">
        <div className="flex min-w-0 items-center gap-3">
          {backHref ? (
            <Button asChild size="icon" variant="ghost">
              <Link aria-label="Back" href={backHref}>
                <ArrowLeft />
              </Link>
            </Button>
          ) : (
            <div className="flex size-8 items-center justify-center rounded-md border bg-card text-sm font-semibold">
              T
            </div>
          )}
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{title}</div>
            {subtitle ? <div className="truncate text-xs text-muted-foreground">{subtitle}</div> : null}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden h-8 w-64 items-center gap-2 rounded-md border bg-card px-2.5 text-xs text-muted-foreground md:flex">
            <Search className="size-3.5" />
            Search returns, clients, documents
          </div>
          <Button aria-label="Settings" size="icon" variant="ghost">
            <Settings2 />
          </Button>
        </div>
      </div>
    </header>
  );
}
