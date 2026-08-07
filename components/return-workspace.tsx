"use client";

import { useEffect, useMemo, useState } from "react";
import { AppHeader } from "@/components/app-shell";
import { RightInspector } from "@/components/right-inspector";
import { StatusBadge } from "@/components/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { getLoadingMessage, reviewField } from "@/lib/mock-ai";
import { cn } from "@/lib/utils";
import type { AiAnalysis, TaxField, TaxReturn } from "@/lib/types";

const navItems = ["Overview", "Income", "Deductions", "Credits", "Documents"];

function FieldRow({
  field,
  selected,
  onSelect
}: {
  field: TaxField;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      className={cn(
        "relative grid w-full grid-cols-[1fr_132px_112px] items-center gap-4 border-b border-l-[3px] border-l-transparent px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-muted/45",
        selected && "border-l-zinc-900 bg-zinc-50 hover:bg-zinc-50"
      )}
      onClick={onSelect}
      type="button"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium">{field.label}</span>
          {field.updatedBy ? <Badge variant="modified">Modified</Badge> : null}
        </div>
        <div className="mt-1 truncate text-xs text-muted-foreground">{field.sourceSummary}</div>
      </div>
      <div className="text-right text-sm font-semibold tabular-nums">{field.value}</div>
      <div className="flex justify-end">
        <StatusBadge status={field.status} />
      </div>
    </button>
  );
}

export function ReturnWorkspace({ taxReturn }: { taxReturn: TaxReturn }) {
  const [fields, setFields] = useState<TaxField[]>(taxReturn.fields);
  const [selectedId, setSelectedId] = useState(taxReturn.fields[2]?.id ?? taxReturn.fields[0]?.id);
  const [reviewState, setReviewState] = useState<{
    analysis?: AiAnalysis;
    fieldId?: string;
    loading: boolean;
    loadingIndex: number;
  }>({
    fieldId: taxReturn.fields[2]?.id ?? taxReturn.fields[0]?.id,
    loading: true,
    loadingIndex: 0
  });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [note, setNote] = useState("");

  const selectedField = useMemo(
    () => fields.find((field) => field.id === selectedId) ?? fields[0],
    [fields, selectedId]
  );

  useEffect(() => {
    if (!selectedField) {
      return;
    }

    let active = true;
    const interval = window.setInterval(
      () =>
        setReviewState((current) =>
          current.fieldId === selectedField.id
            ? { ...current, loadingIndex: current.loadingIndex + 1 }
            : current
        ),
      650
    );

    reviewField(selectedField).then((result) => {
      if (active) {
        setReviewState({
          analysis: result,
          fieldId: selectedField.id,
          loading: false,
          loadingIndex: 0
        });
      }
    });

    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, [selectedField]);

  function updateField(fieldId: string, updater: (field: TaxField) => TaxField) {
    setFields((current) => current.map((field) => (field.id === fieldId ? updater(field) : field)));
  }

  function applyCorrection() {
    updateField("federal-tax-withheld", (field) => ({
      ...field,
      value: field.discrepancy?.sourceValue ?? field.value,
      status: "Verified",
      traceKind: "direct",
      extractionMethod: "Direct extraction",
      discrepancy: undefined,
      updatedBy: "Updated by Emma Chen - just now",
      audit: [
        {
          actor: "Emma Chen",
          detail: "$8,240 -> $8,420",
          note: note || "Corrected source mismatch",
          time: "just now"
        },
        ...field.audit
      ]
    }));
    setConfirmOpen(false);
    setNote("");
  }

  function confirmDividend(value: string) {
    updateField("dividend-income", (field) => ({
      ...field,
      value,
      status: "Verified",
      updatedBy: "Updated by Emma Chen - just now",
      audit: [
        {
          actor: "Emma Chen",
          detail: `Confirmed ${value}`,
          note: value === field.alternative ? "Used alternative extraction" : "Confirmed detected value",
          time: "just now"
        },
        ...field.audit
      ]
    }));
  }

  if (!selectedField) {
    return null;
  }

  const selectedReviewState =
    reviewState.fieldId === selectedField.id
      ? reviewState
      : {
          analysis: undefined,
          fieldId: selectedField.id,
          loading: true,
          loadingIndex: 0
        };

  return (
    <main className="h-screen overflow-hidden bg-background">
      <AppHeader backHref="/returns" subtitle={`${taxReturn.taxpayer} - ${taxReturn.type}`} title="Trace" />
      <div className="grid h-[calc(100vh-56px)] overflow-hidden grid-cols-[220px_minmax(0,1fr)_minmax(390px,480px)] max-xl:grid-cols-[188px_minmax(0,1fr)_minmax(360px,430px)] max-lg:grid-cols-[minmax(0,1fr)_380px]">
        <aside className="h-full overflow-y-auto border-r bg-card px-3 py-4 max-lg:hidden">
          <div className="px-2 text-xs font-medium uppercase text-muted-foreground">Return</div>
          <nav className="mt-3 space-y-1">
            {navItems.map((item) => (
              <button
                className={cn(
                  "flex h-8 w-full items-center rounded-md px-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground",
                  item === "Income" && "bg-muted text-foreground"
                )}
                key={item}
                type="button"
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="mt-6 rounded-lg border bg-background p-3">
            <div className="text-xs font-medium text-muted-foreground">Return status</div>
            <div className="mt-2 text-sm font-semibold">{taxReturn.priority}</div>
            <div className="mt-2 h-1.5 rounded-full bg-muted">
              <div className="h-full rounded-full bg-foreground" style={{ width: `${taxReturn.progress}%` }} />
            </div>
          </div>
        </aside>

        <section className="h-full min-w-0 overflow-y-auto bg-background p-5">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-semibold">{taxReturn.taxpayer}</h1>
              <p className="mt-1 text-sm text-muted-foreground">{taxReturn.summary}</p>
            </div>
            <Badge variant={taxReturn.priority === "High priority" ? "warning" : "neutral"}>{taxReturn.dueDate}</Badge>
          </div>

          <div className="overflow-hidden rounded-lg border bg-card shadow-panel">
            <div className="grid grid-cols-[1fr_132px_112px] gap-4 border-b px-4 py-2 text-xs font-medium text-muted-foreground">
              <div>Field</div>
              <div className="text-right">Return value</div>
              <div className="text-right">Status</div>
            </div>
            {fields.map((field) => (
              <FieldRow
                field={field}
                key={field.id}
                onSelect={() => setSelectedId(field.id)}
                selected={selectedField.id === field.id}
              />
            ))}
          </div>
        </section>

        <RightInspector
          analysis={selectedReviewState.analysis}
          field={selectedField}
          loading={selectedReviewState.loading}
          loadingMessage={getLoadingMessage(selectedReviewState.loadingIndex)}
          onConfirmDividend={() => confirmDividend(selectedField.value)}
          onCorrect={() => setConfirmOpen(true)}
          onUseAlternative={() => selectedField.alternative && confirmDividend(selectedField.alternative)}
        />
      </div>

      <Dialog onOpenChange={setConfirmOpen} open={confirmOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update return value?</DialogTitle>
            <DialogDescription>Federal tax withheld</DialogDescription>
          </DialogHeader>
          <div className="mt-4 rounded-lg border bg-muted/35 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">$8,240</span>
              <span className="text-muted-foreground">-&gt;</span>
              <span className="font-semibold">$8,420</span>
            </div>
            <div className="mt-3 border-t pt-3 text-sm">
              <div className="text-muted-foreground">Reason</div>
              <div className="mt-1 font-medium">Source document mismatch</div>
            </div>
          </div>
          <label className="mt-4 block text-sm font-medium" htmlFor="correction-note">
            Optional note
          </label>
          <textarea
            className="mt-2 min-h-20 w-full resize-none rounded-md border bg-card px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
            id="correction-note"
            onChange={(event) => setNote(event.target.value)}
            placeholder="Add audit note"
            value={note}
          />
          <div className="mt-5 flex justify-end gap-2">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={applyCorrection}>Update value</Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
