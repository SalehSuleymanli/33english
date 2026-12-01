import { Tr } from "@/components/i18n/Tr";
import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { PricingTable } from "@/components/site/PricingTable";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Start free. 49 AZN a month or 120 AZN once for lifetime access.",
};

export default function PricingPage() {
  return (
    <>
      <PageIntro title="Start free. Go further when you're ready.">
        <p>
          <Tr>{"The first week is always free. Premium unlocks all 33 days — pay monthly, or once for lifetime access."}</Tr>
        </p>
      </PageIntro>
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <PricingTable />
        <p className="mt-6 text-sm text-muted">
          <Tr>{"Prices in Azerbaijani manat (AZN). The monthly plan gives 30 days of access and never renews by itself."}</Tr>
        </p>
      </div>
    </>
  );
}
