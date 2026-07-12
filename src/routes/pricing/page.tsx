import { PricingComparisonTable } from "@/components/sections/pricing-comparison-table/pricing-comparison-table";
import { PricingSection } from "@/components/sections/pricing-section/pricing-section";

export default function PricingPage() {
  return (
    <main>
      <PricingSection />
      <PricingComparisonTable />
    </main>
  );
}
