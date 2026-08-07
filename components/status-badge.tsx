import { Badge } from "@/components/ui/badge";
import type { ReturnStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: ReturnStatus }) {
  const variant =
    status === "Verified"
      ? "success"
      : status === "Needs review" || status === "AI Suggested"
        ? "warning"
        : status === "Source missing"
          ? "missing"
          : status === "Modified"
            ? "modified"
            : status === "Locked"
              ? "locked"
              : "neutral";

  return <Badge variant={variant}>{status}</Badge>;
}
