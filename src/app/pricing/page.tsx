import { NextIntlClientProvider } from "next-intl";
import type { AbstractIntlMessages } from "use-intl";
import { Footer } from "@/components/layout/footer/footer";
import { Header } from "@/components/layout/header/header";
import { PricingComparisonTable } from "@/components/sections/pricing-comparison-table/pricing-comparison-table";
import { PricingSection } from "@/components/sections/pricing-section/pricing-section";
import messages from "@/messages/es.json";

export default function PricingPage() {
  return (
    <NextIntlClientProvider locale="es" messages={messages as unknown as AbstractIntlMessages}>
      <Header />
      <main>
        <PricingSection />
        <PricingComparisonTable />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
