import type { Metadata } from "next";
import { LegalText } from "@/components/site/LegalText";

export const metadata: Metadata = { title: "Refund policy" };
export default function Page() {
  return <LegalText doc="refund" />;
}
