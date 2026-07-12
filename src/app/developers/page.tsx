import { NextIntlClientProvider } from "next-intl";
import type { AbstractIntlMessages } from "use-intl";
import { Header } from "@/components/layout/header/header";
import { Footer } from "@/components/layout/footer/footer";
import { DeveloperSection } from "@/components/sections/developer-section/developer-section";
import { FeaturesSection } from "@/components/sections/features-section/features-section";
import { HowItWorks } from "@/components/sections/how-it-works/how-it-works";
import { FinalCTA } from "@/components/sections/final-cta/final-cta";
import messages from "@/messages/es.json";

export default function DevelopersPage() {
  return (
    <NextIntlClientProvider locale="es" messages={messages as unknown as AbstractIntlMessages}>
      <Header />
      <main>
        <DeveloperSection />
        <FeaturesSection />
        <HowItWorks />
        <FinalCTA />
      </main>
      <Footer />
    </NextIntlClientProvider>
  );
}
