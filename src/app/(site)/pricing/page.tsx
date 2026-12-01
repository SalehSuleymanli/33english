import type { Metadata } from "next";
import { PageIntro } from "@/components/site/PageIntro";
import { PricingTable } from "@/components/site/PricingTable";

export const metadata: Metadata = { title: "Pricing", description: "Start free. 49 AZN a month or 120 AZN once for lifetime access." };

export default function PricingPage() {
  return (
    <>
      <PageIntro title="Start free. Go further when you're ready.">
        <p>The first week is always free. Premium unlocks all 33 days — pay monthly, or once for lifetime access.</p>
      </PageIntro>
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <PricingTable />
        <p className="mt-6 text-sm text-muted">
          Prices in Azerbaijani manat (AZN). A monthly plan can be cancelled at any time and keeps access until the end of the month you paid for.
        </p>
      </div>
    </>
  );
}
