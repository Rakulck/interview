# Trace

Trace is a desktop-first SaaS prototype for CPA tax-return review. It demonstrates a mocked AI-assisted workflow where reviewers can inspect return values, trace each value to source documents, review discrepancies, and record correction history.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn-style UI primitives
- Lucide icons
- Geist font
- Framer Motion for subtle state transitions

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/returns`.

## Production Checks

```bash
npm run typecheck
npm run lint
npm run build
npm audit --audit-level=high
```

## Routes

- `/returns` - return review queue
- `/returns/sarah-miller` - primary demo return with discrepancy workflow
- `/returns/john-smith` - mostly verified return
- `/documents/w2-acme` - standalone source document view

All data, document extraction, and AI review results are mocked locally. There is no authentication, backend, database, OCR, document parsing, or live LLM integration.
