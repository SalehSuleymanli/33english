import type { Metadata } from "next";
import { LegalText } from "@/components/site/LegalText";

export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return <LegalText doc="contact" />;
}
