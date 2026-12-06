import type { Metadata } from "next";
import { AdminApplications } from "@/components/classroom/AdminApplications";

export const metadata: Metadata = { title: "Teacher applications" };
export default function Page() {
  return <AdminApplications />;
}
