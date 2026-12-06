import type { Metadata } from "next";
import { Suspense } from "react";
import { ClassDashboardFromQuery } from "@/components/classroom/ClassDashboard";

export const metadata: Metadata = { title: "Class" };
export default function Page() {
  return (
    <Suspense fallback={null}>
      <ClassDashboardFromQuery />
    </Suspense>
  );
}
