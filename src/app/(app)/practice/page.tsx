import type { Metadata } from "next";
import { Suspense } from "react";
import { PracticeView } from "@/components/app/views/PracticeView";

export const metadata: Metadata = { title: "Practice" };
export default function Page() {
  return (
    <Suspense fallback={<div className="h-64 animate-pulse rounded-2xl bg-surface-2" aria-busy="true" />}>
      <PracticeView />
    </Suspense>
  );
}
