import type { Metadata } from "next";
import { LegalText } from "@/components/site/LegalText";

export const metadata: Metadata = { title: "About us" };
export default function Page() {
  return <LegalText doc="about" />;
}
