export type ReturnStatus =
  | "Verified"
  | "AI Suggested"
  | "Needs review"
  | "Source missing"
  | "Modified"
  | "Locked";

export type Priority = "High priority" | "Ready to review" | "Waiting" | "Normal";

export type TraceKind = "direct" | "calculated" | "mismatch" | "low-confidence" | "missing";

export type DocumentSection = {
  id: string;
  label: string;
  value?: string;
};

export type TaxDocument = {
  id: string;
  title: string;
  issuer: string;
  type: "W-2" | "1099-INT" | "1099-DIV" | "1099-R" | "Summary";
  taxYear: string;
  pages: number;
  sections: DocumentSection[];
};

export type TraceSource = {
  documentId: string;
  documentTitle: string;
  page: number;
  section: string;
  sectionLabel: string;
  value: string;
};

export type AuditEntry = {
  actor: string;
  detail: string;
  note?: string;
  time: string;
};

export type TaxField = {
  id: string;
  label: string;
  category: "Income" | "Payments" | "Deductions" | "Credits";
  value: string;
  status: ReturnStatus;
  traceKind: TraceKind;
  sourceSummary: string;
  extractionMethod: string;
  confidence?: number;
  sources: TraceSource[];
  formula?: string;
  discrepancy?: {
    returnValue: string;
    sourceValue: string;
    difference: string;
    reason: string;
  };
  alternative?: string;
  expectedDocument?: string;
  updatedBy?: string;
  audit: AuditEntry[];
};

export type TaxReturn = {
  id: string;
  taxpayer: string;
  type: string;
  priority: Priority;
  summary: string;
  dueDate: string;
  progress: number;
  statusGroup: "Needs attention" | "Ready to review" | "Waiting" | "All returns";
  fields: TaxField[];
  documentIds: string[];
};

export type AiAnalysis = {
  headline: string;
  body: string;
  confidence?: number;
  evidence: string[];
  actionTone: "neutral" | "warning" | "missing" | "success";
};
