import type { Metadata } from "next";
import { ClassesView } from "@/components/classroom/ClassesView";

export const metadata: Metadata = { title: "Classes" };
export default function Page() {
  return <ClassesView />;
}
