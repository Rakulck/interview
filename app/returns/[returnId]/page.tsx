import { notFound } from "next/navigation";
import { ReturnWorkspace } from "@/components/return-workspace";
import { getReturn } from "@/lib/mock-data";

export default async function ReturnPage({ params }: { params: Promise<{ returnId: string }> }) {
  const { returnId } = await params;
  const taxReturn = getReturn(returnId);

  if (!taxReturn || taxReturn.id === "acme-llc") {
    notFound();
  }

  return <ReturnWorkspace taxReturn={taxReturn} />;
}
