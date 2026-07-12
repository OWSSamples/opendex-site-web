import { DeveloperSection } from "@/components/sections/developer-section/developer-section";
import { FeaturesSection } from "@/components/sections/features-section/features-section";
import { HowItWorks } from "@/components/sections/how-it-works/how-it-works";
import { FinalCTA } from "@/components/sections/final-cta/final-cta";

export default function DevelopersPage() {
  return (
    <main>
      <DeveloperSection />
      <FeaturesSection />
      <HowItWorks />
      <FinalCTA />
    </main>
  );
}
