import type { Metadata } from "next";
import { LegalText } from "@/components/site/LegalText";

export const metadata: Metadata = { title: "Terms of service" };
export default function TermsPage() {
  return <LegalText doc="terms" />;
}
