import type { Metadata } from "next";
import { LegalText } from "@/components/site/LegalText";

export const metadata: Metadata = { title: "Privacy policy" };
export default function PrivacyPage() {
  return <LegalText doc="privacy" />;
}
