import type { TaxDocument, TaxReturn } from "@/lib/types";

export const documents: Record<string, TaxDocument> = {
  "w2-acme": {
    id: "w2-acme",
    title: "Acme Corporation W-2",
    issuer: "Acme Corporation",
    type: "W-2",
    taxYear: "2025",
    pages: 1,
    sections: [
      { id: "box-1", label: "Box 1 Wages, tips, other compensation", value: "$87,450" },
      { id: "box-2", label: "Box 2 Federal income tax withheld", value: "$8,420" },
      { id: "box-3", label: "Box 3 Social security wages", value: "$87,450" },
      { id: "box-17", label: "Box 17 State income tax", value: "$4,360" }
    ]
  },
  "1099-chase": {
    id: "1099-chase",
    title: "Chase 1099-INT",
    issuer: "Chase",
    type: "1099-INT",
    taxYear: "2025",
    pages: 1,
    sections: [{ id: "interest-income", label: "Box 1 Interest income", value: "$2,340" }]
  },
  "1099-marcus": {
    id: "1099-marcus",
    title: "Marcus 1099-INT",
    issuer: "Marcus",
    type: "1099-INT",
    taxYear: "2025",
    pages: 1,
    sections: [{ id: "interest-income", label: "Box 1 Interest income", value: "$1,820" }]
  },
  "1099-boa": {
    id: "1099-boa",
    title: "Bank of America 1099-INT",
    issuer: "Bank of America",
    type: "1099-INT",
    taxYear: "2025",
    pages: 1,
    sections: [{ id: "interest-income", label: "Box 1 Interest income", value: "$760" }]
  },
  "1099-div-vanguard": {
    id: "1099-div-vanguard",
    title: "Vanguard 1099-DIV",
    issuer: "Vanguard Brokerage",
    type: "1099-DIV",
    taxYear: "2025",
    pages: 2,
    sections: [
      { id: "ordinary-dividends", label: "Box 1a Total ordinary dividends", value: "$6,800" },
      { id: "ordinary-dividends-alt", label: "Review candidate from scan artifact", value: "$8,800" }
    ]
  },
  "interest-summary": {
    id: "interest-summary",
    title: "Interest Income Source Set",
    issuer: "Trace calculation",
    type: "Summary",
    taxYear: "2025",
    pages: 1,
    sections: [
      { id: "source-chase", label: "Chase 1099-INT", value: "$2,340" },
      { id: "source-marcus", label: "Marcus 1099-INT", value: "$1,820" },
      { id: "source-boa", label: "Bank of America 1099-INT", value: "$760" }
    ]
  }
};

export const returns: TaxReturn[] = [
  {
    id: "sarah-miller",
    taxpayer: "Sarah Miller",
    type: "2025 Individual Return",
    priority: "High priority",
    summary: "AI detected possible W-2 mismatch",
    dueDate: "Aug 12",
    progress: 68,
    statusGroup: "Needs attention",
    documentIds: ["w2-acme", "1099-chase", "1099-marcus", "1099-boa", "1099-div-vanguard"],
    fields: [
      {
        id: "wages",
        label: "Wages",
        category: "Income",
        value: "$87,450",
        status: "Verified",
        traceKind: "direct",
        sourceSummary: "Acme Corporation W-2, Page 1, Box 1",
        extractionMethod: "Direct extraction",
        confidence: 99,
        sources: [
          {
            documentId: "w2-acme",
            documentTitle: "Acme Corporation W-2",
            page: 1,
            section: "box-1",
            sectionLabel: "Box 1",
            value: "$87,450"
          }
        ],
        audit: [
          { actor: "AI extraction", detail: "Extracted $87,450 from W-2 Box 1", time: "Earlier today" },
          { actor: "Initial value", detail: "$87,450", time: "Import" }
        ]
      },
      {
        id: "interest-income",
        label: "Interest income",
        category: "Income",
        value: "$4,920",
        status: "AI Suggested",
        traceKind: "calculated",
        sourceSummary: "Three linked 1099-INT documents",
        extractionMethod: "Calculated",
        confidence: 94,
        formula: "2340 + 1820 + 760 = 4920",
        sources: [
          {
            documentId: "1099-chase",
            documentTitle: "Chase 1099-INT",
            page: 1,
            section: "interest-income",
            sectionLabel: "Box 1",
            value: "$2,340"
          },
          {
            documentId: "1099-marcus",
            documentTitle: "Marcus 1099-INT",
            page: 1,
            section: "interest-income",
            sectionLabel: "Box 1",
            value: "$1,820"
          },
          {
            documentId: "1099-boa",
            documentTitle: "Bank of America 1099-INT",
            page: 1,
            section: "interest-income",
            sectionLabel: "Box 1",
            value: "$760"
          }
        ],
        audit: [
          { actor: "AI extraction", detail: "Calculated from three 1099-INT sources", time: "Earlier today" },
          { actor: "Initial value", detail: "$4,920", time: "Import" }
        ]
      },
      {
        id: "federal-tax-withheld",
        label: "Federal tax withheld",
        category: "Payments",
        value: "$8,240",
        status: "Needs review",
        traceKind: "mismatch",
        sourceSummary: "Acme Corporation W-2, Page 1, Box 2",
        extractionMethod: "AI discrepancy",
        confidence: 96,
        sources: [
          {
            documentId: "w2-acme",
            documentTitle: "Acme Corporation W-2",
            page: 1,
            section: "box-2",
            sectionLabel: "Box 2",
            value: "$8,420"
          }
        ],
        discrepancy: {
          returnValue: "$8,240",
          sourceValue: "$8,420",
          difference: "$180",
          reason: "Source document mismatch"
        },
        audit: [
          { actor: "AI extraction", detail: "Suggested $8,420", time: "Earlier today" },
          { actor: "Initial value", detail: "$8,240", time: "Import" }
        ]
      },
      {
        id: "dividend-income",
        label: "Dividend income",
        category: "Income",
        value: "$6,800",
        status: "Needs review",
        traceKind: "low-confidence",
        sourceSummary: "Vanguard 1099-DIV, Page 1, Box 1a",
        extractionMethod: "Low confidence",
        confidence: 61,
        alternative: "$8,800",
        sources: [
          {
            documentId: "1099-div-vanguard",
            documentTitle: "Vanguard 1099-DIV",
            page: 1,
            section: "ordinary-dividends",
            sectionLabel: "Box 1a",
            value: "$6,800"
          }
        ],
        audit: [
          { actor: "AI extraction", detail: "Detected $6,800 with possible alternative $8,800", time: "Earlier today" },
          { actor: "Initial value", detail: "$6,800", time: "Import" }
        ]
      },
      {
        id: "retirement-distribution",
        label: "Retirement distribution",
        category: "Income",
        value: "$12,400",
        status: "Source missing",
        traceKind: "missing",
        sourceSummary: "No supporting document linked",
        extractionMethod: "Source unavailable",
        expectedDocument: "1099-R",
        sources: [],
        audit: [{ actor: "Initial value", detail: "$12,400", time: "Import" }]
      }
    ]
  },
  {
    id: "john-smith",
    taxpayer: "John Smith",
    type: "2025 Individual Return",
    priority: "Ready to review",
    summary: "2 low-confidence extractions",
    dueDate: "Aug 18",
    progress: 86,
    statusGroup: "Ready to review",
    documentIds: ["w2-acme", "1099-chase"],
    fields: [
      {
        id: "wages",
        label: "Wages",
        category: "Income",
        value: "$104,300",
        status: "Verified",
        traceKind: "direct",
        sourceSummary: "Northstar Systems W-2, Page 1, Box 1",
        extractionMethod: "Direct extraction",
        confidence: 99,
        sources: [
          {
            documentId: "w2-acme",
            documentTitle: "Northstar Systems W-2",
            page: 1,
            section: "box-1",
            sectionLabel: "Box 1",
            value: "$104,300"
          }
        ],
        audit: [{ actor: "AI extraction", detail: "Verified against W-2 Box 1", time: "Yesterday" }]
      },
      {
        id: "interest-income",
        label: "Interest income",
        category: "Income",
        value: "$840",
        status: "Verified",
        traceKind: "direct",
        sourceSummary: "Chase 1099-INT, Page 1, Box 1",
        extractionMethod: "Direct extraction",
        confidence: 98,
        sources: [
          {
            documentId: "1099-chase",
            documentTitle: "Chase 1099-INT",
            page: 1,
            section: "interest-income",
            sectionLabel: "Box 1",
            value: "$840"
          }
        ],
        audit: [{ actor: "AI extraction", detail: "Verified $840", time: "Yesterday" }]
      }
    ]
  },
  {
    id: "acme-llc",
    taxpayer: "Acme LLC",
    type: "2025 Business Return",
    priority: "Waiting",
    summary: "Waiting on client document",
    dueDate: "Aug 20",
    progress: 34,
    statusGroup: "Waiting",
    documentIds: [],
    fields: []
  }
];

export function getReturn(returnId: string) {
  return returns.find((taxReturn) => taxReturn.id === returnId);
}

export function getDocument(documentId: string) {
  return documents[documentId];
}
