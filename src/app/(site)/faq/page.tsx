import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { FaqList } from "@/components/site/FaqList";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <>
      <PageIntro title="Questions and answers" />
      <FaqList />
    </>
  );
}
