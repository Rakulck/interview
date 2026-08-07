import Link from "next/link";
import { notFound } from "next/navigation";
import { AppHeader } from "@/components/app-shell";
import { DocumentViewer } from "@/components/document-viewer";
import { Button } from "@/components/ui/button";
import { getDocument } from "@/lib/mock-data";

export default async function DocumentPage({ params }: { params: Promise<{ docId: string }> }) {
  const { docId } = await params;
  const document = getDocument(docId);

  if (!document) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <AppHeader backHref="/returns/sarah-miller" subtitle="Standalone source view" title="Trace" />
      <div className="mx-auto w-full max-w-4xl px-5 py-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold">{document.title}</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {document.issuer} - {document.taxYear} tax year
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/returns/sarah-miller">Open return</Link>
          </Button>
        </div>
        <DocumentViewer activeSection={document.type === "W-2" ? "box-2" : document.sections[0]?.id} document={document} />
      </div>
    </main>
  );
}
