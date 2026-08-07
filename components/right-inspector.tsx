"use client";

import { useState } from "react";
import { AlertTriangle, Check, ChevronDown, CircleDashed, ExternalLink, FileQuestion, Link2, MessageSquarePlus, Pencil } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { InspectorDocumentPreview } from "@/components/document-viewer";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { getDocument } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { AiAnalysis, TaxField } from "@/lib/types";

type InspectorTab = "Source" | "Trace" | "History";

function DetailRow({
  label,
  value,
  align = "right"
}: {
  label: string;
  value: React.ReactNode;
  align?: "right" | "left";
}) {
  return (
    <div className="grid grid-cols-[118px_1fr] gap-4 py-2 text-sm">
      <div className="text-xs font-medium uppercase tracking-normal text-muted-foreground">{label}</div>
      <div className={cn("font-medium text-foreground", align === "right" && "text-right")}>{value}</div>
    </div>
  );
}

function CompactStatus({
  analysis,
  field
}: {
  analysis?: AiAnalysis;
  field: TaxField;
}) {
  const tone = analysis?.actionTone ?? (field.status === "Verified" ? "success" : "warning");
  const title =
    analysis?.headline ??
    (field.traceKind === "calculated"
      ? "Calculation verified"
      : field.traceKind === "missing"
        ? "No supporting document found"
        : "Source verified");
  const body =
    analysis?.body ??
    (field.traceKind === "calculated"
      ? "Trace recomputed the return value from linked source documents."
      : field.traceKind === "missing"
        ? "This value currently has no source document linked."
        : "Return value matches the linked source document.");

  return (
    <div className="border-t pt-4">
      <div className="flex gap-3">
        <div
          className={cn(
            "mt-0.5 flex size-5 items-center justify-center rounded-sm border",
            tone === "success" && "border-emerald-200 bg-emerald-50 text-emerald-700",
            tone === "warning" && "border-amber-200 bg-amber-50 text-amber-800",
            tone === "missing" && "border-zinc-300 bg-zinc-100 text-zinc-700"
          )}
        >
          {tone === "success" ? (
            <Check className="size-3.5" />
          ) : tone === "missing" ? (
            <FileQuestion className="size-3.5" />
          ) : (
            <AlertTriangle className="size-3.5" />
          )}
        </div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-sm leading-5 text-muted-foreground">{body}</div>
        </div>
      </div>
    </div>
  );
}

function SourceTab({ field }: { field: TaxField }) {
  const source = field.sources[0];
  const document = source ? getDocument(source.documentId) : undefined;

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="px-4 py-4">
        <div className="text-xs font-semibold uppercase text-muted-foreground">Source</div>
        <div className="mt-2 text-sm font-semibold">{source?.documentTitle ?? "No source linked"}</div>
        <div className="mt-1 text-xs text-muted-foreground">
          {source ? `Page ${source.page} - ${source.sectionLabel}` : `Expected document: ${field.expectedDocument ?? "Unavailable"}`}
        </div>
      </div>
      <div className="min-h-0 flex-1 border-y">
        <InspectorDocumentPreview activeSection={source?.section} document={document} />
      </div>
      <div className="px-4 py-3">
        {document ? (
          <Link
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
            href={`/documents/${document.id}`}
          >
            Open full document
            <ExternalLink className="size-3" />
          </Link>
        ) : (
          <span className="text-xs text-muted-foreground">No document available</span>
        )}
      </div>
    </div>
  );
}

function MismatchActions({
  field,
  analysis,
  onCorrect
}: {
  field: TaxField;
  analysis?: AiAnalysis;
  onCorrect: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (!field.discrepancy) {
    return null;
  }

  return (
    <div className="space-y-3 border-t pt-4">
      <div className="flex flex-wrap gap-2">
        <Button onClick={onCorrect} size="sm">
          <Check />
          Correct to {field.discrepancy.sourceValue}
        </Button>
        <Button size="sm" variant="outline">
          Keep {field.discrepancy.returnValue}
        </Button>
        <Button size="sm" variant="outline">
          <MessageSquarePlus />
          Flag for later
        </Button>
      </div>
      <button
        className="flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
        onClick={() => setExpanded((value) => !value)}
        type="button"
      >
        Why was this flagged?
        <ChevronDown className={cn("size-3 transition-transform", expanded && "rotate-180")} />
      </button>
      {expanded ? (
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="text-xs leading-5 text-muted-foreground"
          initial={{ opacity: 0, y: -3 }}
          transition={{ duration: 0.12 }}
        >
          <p>I compared the value currently entered in Form 1040 with Box 2 of the linked W-2.</p>
          <div className="mt-2 font-medium text-foreground">Evidence:</div>
          {(analysis?.evidence ?? []).map((item) => (
            <div key={item}>{item}</div>
          ))}
        </motion.div>
      ) : null}
    </div>
  );
}

function LowConfidenceActions({
  field,
  onConfirmDividend,
  onUseAlternative
}: {
  field: TaxField;
  onConfirmDividend: () => void;
  onUseAlternative: () => void;
}) {
  if (field.traceKind !== "low-confidence") {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 border-t pt-4">
      <Button onClick={onConfirmDividend} size="sm">
        Confirm {field.value}
      </Button>
      <Button onClick={onUseAlternative} size="sm" variant="outline">
        Use {field.alternative}
      </Button>
      <Button size="sm" variant="outline">
        <Pencil />
        Enter manually
      </Button>
    </div>
  );
}

function MissingSourceActions({ field }: { field: TaxField }) {
  if (field.traceKind !== "missing") {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 border-t pt-4">
      <Button size="sm">
        <MessageSquarePlus />
        Request from client
      </Button>
      <Button size="sm" variant="outline">
        <Link2 />
        Link document
      </Button>
    </div>
  );
}

function TraceTab({
  field,
  analysis,
  loading,
  loadingMessage,
  onCorrect,
  onConfirmDividend,
  onUseAlternative
}: {
  field: TaxField;
  analysis?: AiAnalysis;
  loading: boolean;
  loadingMessage: string;
  onCorrect: () => void;
  onConfirmDividend: () => void;
  onUseAlternative: () => void;
}) {
  const source = field.sources[0];

  return (
    <div className="h-full min-h-0 overflow-y-auto px-4 py-4">
      <div className="text-xs font-semibold uppercase text-muted-foreground">Trace</div>
      {loading ? (
        <div className="mt-4 border-b pb-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <CircleDashed className="size-4 animate-spin text-muted-foreground" />
            {loadingMessage}
          </div>
        </div>
      ) : null}

      <div className="mt-3 divide-y">
        <DetailRow label="Return value" value={field.value} />
        {field.traceKind === "calculated" ? (
          <>
            <div className="py-3">
              <div className="text-xs font-medium uppercase text-muted-foreground">Sources</div>
              <div className="mt-2 space-y-2">
                {field.sources.map((item) => (
                  <div className="flex items-center justify-between gap-4 text-sm" key={`${item.documentId}-${item.value}`}>
                    <span className="text-muted-foreground">{item.documentTitle}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <DetailRow label="Calculation" value={(field.formula ?? "").replace(" = 4920", "") || "Unavailable"} />
            <DetailRow label="Result" value={field.value} />
          </>
        ) : field.traceKind === "missing" ? (
          <DetailRow label="Expected" value={field.expectedDocument ?? "Unavailable"} />
        ) : (
          <>
            <DetailRow label="Source value" value={field.discrepancy?.sourceValue ?? source?.value ?? "Unavailable"} />
            <DetailRow
              align="left"
              label="Source"
              value={
                source ? (
                  <>
                    {source.documentTitle}
                    <div className="mt-1 text-xs font-normal text-muted-foreground">
                      Page {source.page} - {source.sectionLabel}
                    </div>
                  </>
                ) : (
                  "Unavailable"
                )
              }
            />
          </>
        )}
        {field.discrepancy ? <DetailRow label="Difference" value={field.discrepancy.difference} /> : null}
        {field.alternative ? <DetailRow label="Alternative" value={field.alternative} /> : null}
        <DetailRow label="Method" value={field.extractionMethod} />
        <DetailRow label="AI confidence" value={field.confidence ? `${field.confidence}%` : "N/A"} />
      </div>

      <div className="mt-4 space-y-4">
        <CompactStatus analysis={loading ? undefined : analysis} field={field} />
        <MismatchActions analysis={analysis} field={field} onCorrect={onCorrect} />
        <LowConfidenceActions
          field={field}
          onConfirmDividend={onConfirmDividend}
          onUseAlternative={onUseAlternative}
        />
        <MissingSourceActions field={field} />
      </div>
    </div>
  );
}

function HistoryTab({ field }: { field: TaxField }) {
  return (
    <div className="h-full min-h-0 overflow-y-auto px-4 py-4">
      <div className="text-xs font-semibold uppercase text-muted-foreground">History</div>
      <div className="mt-4 space-y-5">
        {field.audit.map((entry, index) => (
          <div className="grid grid-cols-[88px_1fr] gap-3 text-sm" key={`${entry.actor}-${entry.time}-${index}`}>
            <div className="text-xs leading-5 text-muted-foreground">{index === 0 ? entry.time : entry.time}</div>
            <div className="relative border-l pl-4">
              <div className="absolute -left-[5px] top-1.5 size-2 rounded-full bg-zinc-300" />
              <div className="font-medium">{entry.actor}</div>
              <div className="mt-1 leading-5 text-muted-foreground">{entry.detail}</div>
              {entry.note ? <div className="mt-1 leading-5 text-muted-foreground">{entry.note}</div> : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RightInspector({
  field,
  analysis,
  loading,
  loadingMessage,
  onCorrect,
  onConfirmDividend,
  onUseAlternative
}: {
  field: TaxField;
  analysis?: AiAnalysis;
  loading: boolean;
  loadingMessage: string;
  onCorrect: () => void;
  onConfirmDividend: () => void;
  onUseAlternative: () => void;
}) {
  const [tabState, setTabState] = useState<{ fieldId: string; tab: InspectorTab }>({
    fieldId: field.id,
    tab: "Source"
  });
  const tab = tabState.fieldId === field.id ? tabState.tab : "Source";

  return (
    <aside className="h-full min-w-0 overflow-hidden border-l bg-card">
      <div className="flex h-full min-h-0 flex-col">
        <div className="border-b px-4 py-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{field.label}</div>
              <div className="mt-1 text-2xl font-semibold tracking-normal">{field.value}</div>
            </div>
            <StatusBadge status={field.status} />
          </div>
        </div>
        <div className="flex border-b px-4">
          {(["Source", "Trace", "History"] as const).map((item) => (
            <button
              className={cn(
                "mr-6 h-10 border-b-2 border-transparent text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
                tab === item && "border-foreground text-foreground"
              )}
              key={item}
              onClick={() => setTabState({ fieldId: field.id, tab: item })}
              type="button"
            >
              {item}
            </button>
          ))}
        </div>
        <div className="min-h-0 flex-1">
          {tab === "Source" ? <SourceTab field={field} /> : null}
          {tab === "Trace" ? (
            <TraceTab
              analysis={analysis}
              field={field}
              key={field.id}
              loading={loading}
              loadingMessage={loadingMessage}
              onConfirmDividend={onConfirmDividend}
              onCorrect={onCorrect}
              onUseAlternative={onUseAlternative}
            />
          ) : null}
          {tab === "History" ? <HistoryTab field={field} /> : null}
        </div>
      </div>
    </aside>
  );
}
