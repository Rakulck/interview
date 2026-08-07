"use client";

import { useState } from "react";
import { ArrowRight, CircleDashed } from "lucide-react";
import { ReturnWorkspaceSkeleton } from "@/components/return-workspace-skeleton";
import { Button } from "@/components/ui/button";

export function ReviewNavigation({
  href,
  taxpayer
}: {
  href: string;
  taxpayer: string;
}) {
  const [isOpening, setIsOpening] = useState(false);

  function handleClick() {
    setIsOpening(true);
    window.setTimeout(() => {
      window.location.assign(href);
    }, 450);
  }

  return (
    <>
      <Button aria-label={`Review ${taxpayer}`} disabled={isOpening} onClick={handleClick} size="sm" type="button">
        {isOpening ? (
          <>
            <CircleDashed className="animate-spin" />
            Opening
          </>
        ) : (
          <>
            Review
            <ArrowRight />
          </>
        )}
      </Button>
      {isOpening ? (
        <div className="fixed inset-0 z-50 bg-background">
          <ReturnWorkspaceSkeleton taxpayer={taxpayer} subtitle="Opening review workspace" />
        </div>
      ) : null}
    </>
  );
}
