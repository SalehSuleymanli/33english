import type { Metadata } from "next";
import { Suspense } from "react";
import { StudentDetailFromQuery } from "@/components/classroom/StudentDetail";

export const metadata: Metadata = { title: "Student" };
export default function Page() {
  return (
    <Suspense fallback={null}>
      <StudentDetailFromQuery />
    </Suspense>
  );
}
