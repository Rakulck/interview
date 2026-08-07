import type { AiAnalysis, TaxField } from "@/lib/types";

const loadingStates = [
  "Checking source...",
  "Comparing values...",
  "Reviewing transformations..."
];

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function getLoadingMessage(index: number) {
  return loadingStates[index % loadingStates.length];
}

export async function reviewField(field: TaxField): Promise<AiAnalysis> {
  await wait(800 + Math.floor(Math.random() * 401));

  if (field.traceKind === "mismatch") {
    return {
      headline: "Potential mismatch",
      body: "The value on the return doesn't match the value extracted from the source document.",
      confidence: field.confidence,
      evidence: [
        "W-2 - Acme Corporation",
        "Page 1 - Box 2",
        "Detected value: $8,420",
        "No transformation rule explains the $180 difference."
      ],
      actionTone: "warning"
    };
  }

  if (field.traceKind === "low-confidence") {
    return {
      headline: "I'm not confident about this value.",
      body: "The extraction model found another plausible reading in the same source area.",
      confidence: field.confidence,
      evidence: ["Detected: $6,800", "Possible alternative: $8,800", "Vanguard 1099-DIV - Box 1a"],
      actionTone: "warning"
    };
  }

  if (field.traceKind === "missing") {
    return {
      headline: "No supporting document found.",
      body: "This value currently has no source document linked to it.",
      evidence: ["Expected document: 1099-R"],
      actionTone: "missing"
    };
  }

  if (field.traceKind === "calculated") {
    return {
      headline: "Calculation checked",
      body: "Trace matched each contributing document and recomputed the return value.",
      confidence: field.confidence,
      evidence: field.sources.map((source) => `${source.documentTitle}: ${source.value}`),
      actionTone: "success"
    };
  }

  return {
    headline: "Source verified",
    body: "Trace matched the return value to the source document value.",
    confidence: field.confidence,
    evidence: field.sources.map((source) => `${source.documentTitle} - ${source.sectionLabel}: ${source.value}`),
    actionTone: "success"
  };
}
