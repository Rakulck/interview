"use client";

import { FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TaxDocument } from "@/lib/types";

function HighlightBox({
  id,
  activeSection,
  label,
  value,
  className
}: {
  id: string;
  activeSection?: string;
  label: string;
  value?: string;
  className?: string;
}) {
  const active = activeSection === id;
  return (
    <div
      className={cn(
        "relative min-h-16 border bg-white p-2 transition-colors",
        active ? "border-sky-500 bg-sky-50" : "border-zinc-300",
        className
      )}
    >
      <div className="text-[10px] font-medium uppercase leading-3 text-zinc-500">{label}</div>
      {value ? <div className="mt-2 text-sm font-semibold">{value}</div> : null}
    </div>
  );
}

function W2Document({ document, activeSection }: { document: TaxDocument; activeSection?: string }) {
  const section = (id: string) => document.sections.find((item) => item.id === id);

  return (
    <div className="mx-auto w-full max-w-[520px] rounded-sm border border-zinc-400 bg-white p-4 text-zinc-950 shadow-panel">
      <div className="flex items-start justify-between border-b border-zinc-400 pb-3">
        <div>
          <div className="text-[11px] font-semibold uppercase">Form W-2</div>
          <div className="mt-1 text-lg font-bold">Wage and Tax Statement</div>
          <div className="text-xs text-zinc-600">Department of the Treasury - IRS</div>
        </div>
        <div className="text-right text-xs">
          <div className="font-semibold">{document.taxYear}</div>
          <div>Copy B</div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <HighlightBox id="employer" label="Employer" value={document.issuer} />
        <HighlightBox id="employee" label="Employee" value="Sarah Miller" />
        <HighlightBox
          activeSection={activeSection}
          className="col-span-1"
          id="box-1"
          label={section("box-1")?.label ?? "Box 1"}
          value={section("box-1")?.value}
        />
        <HighlightBox
          activeSection={activeSection}
          className="col-span-1"
          id="box-2"
          label={section("box-2")?.label ?? "Box 2"}
          value={section("box-2")?.value}
        />
        <HighlightBox
          activeSection={activeSection}
          id="box-3"
          label={section("box-3")?.label ?? "Box 3"}
          value={section("box-3")?.value}
        />
        <HighlightBox id="box-4" label="Box 4 Social security tax withheld" value="$5,422" />
        <HighlightBox id="state" label="State" value="NY" />
        <HighlightBox
          activeSection={activeSection}
          id="box-17"
          label={section("box-17")?.label ?? "Box 17"}
          value={section("box-17")?.value}
        />
      </div>
    </div>
  );
}

function StatementDocument({ document, activeSection }: { document: TaxDocument; activeSection?: string }) {
  return (
    <div className="mx-auto w-full max-w-[520px] rounded-sm border border-zinc-300 bg-white p-4 text-zinc-950 shadow-panel">
      <div className="flex items-center justify-between border-b pb-3">
        <div>
          <div className="text-[11px] font-semibold uppercase">{document.type}</div>
          <div className="mt-1 text-base font-bold">{document.title}</div>
          <div className="text-xs text-zinc-600">{document.issuer}</div>
        </div>
        <div className="rounded-sm border px-2 py-1 text-xs font-semibold">{document.taxYear}</div>
      </div>
      <div className="mt-4 space-y-2">
        {document.sections.map((section) => (
          <HighlightBox
            activeSection={activeSection}
            id={section.id}
            key={section.id}
            label={section.label}
            value={section.value}
          />
        ))}
      </div>
    </div>
  );
}

export function DocumentViewer({
  document,
  activeSection
}: {
  document?: TaxDocument;
  activeSection?: string;
}) {
  if (!document) {
    return (
      <div className="flex min-h-[360px] flex-col items-center justify-center rounded-lg border border-dashed bg-card p-8 text-center">
        <FileText className="size-8 text-muted-foreground" />
        <div className="mt-3 text-sm font-semibold">No source document linked</div>
        <div className="mt-1 max-w-64 text-xs text-muted-foreground">
          Select a field with source evidence or link a document to continue review.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold">{document.title}</div>
          <div className="text-xs text-muted-foreground">
            Page 1 of {document.pages} - {document.issuer}
          </div>
        </div>
        <Badge>{document.type}</Badge>
      </div>
      <div className="max-h-[390px] overflow-auto rounded-lg border bg-zinc-100 p-4 tax-form-grid">
        {document.type === "W-2" ? (
          <W2Document activeSection={activeSection} document={document} />
        ) : (
          <StatementDocument activeSection={activeSection} document={document} />
        )}
      </div>
    </div>
  );
}

export function InspectorDocumentPreview({
  document,
  activeSection
}: {
  document?: TaxDocument;
  activeSection?: string;
}) {
  if (!document) {
    return (
      <div className="flex h-full min-h-0 flex-col items-center justify-center rounded-md border border-dashed bg-background p-8 text-center">
        <FileText className="size-7 text-muted-foreground" />
        <div className="mt-3 text-sm font-semibold">No supporting document found</div>
        <div className="mt-1 max-w-64 text-xs leading-5 text-muted-foreground">
          This value currently has no source document linked.
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-0 items-start justify-center overflow-hidden bg-zinc-100 p-3 tax-form-grid">
      <div className="w-full origin-top scale-[0.92] max-xl:scale-[0.86]">
        {document.type === "W-2" ? (
          <W2Document activeSection={activeSection} document={document} />
        ) : (
          <StatementDocument activeSection={activeSection} document={document} />
        )}
      </div>
    </div>
  );
}
