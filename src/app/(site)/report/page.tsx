import type { Metadata } from "next";
import { Suspense } from "react";
import { ParentReport } from "@/components/classroom/ParentReport";

export const metadata: Metadata = { title: "Progress report", robots: { index: false, follow: false } };
export default function Page() {
  return (
    <Suspense fallback={null}>
      <ParentReport />
    </Suspense>
  );
}
