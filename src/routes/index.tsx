import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { TrustSection } from "@/components/landing/trust-section";
import { StorySection } from "@/components/landing/story-section";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeaturesSection } from "@/components/landing/features-section";
import { IntelligenceMap } from "@/components/landing/intelligence-map";
import { ImpactSection } from "@/components/landing/impact-section";
import { TechnologySection } from "@/components/landing/technology-section";
import { TestimonialsSection } from "@/components/landing/testimonials-section";
import { CtaSection } from "@/components/landing/cta-section";
import { SiteFooter } from "@/components/landing/site-footer";

export const Route = createFileRoute("/")({
  component: LandingPage,
});

function LandingPage() {
  return (
    <main className="relative overflow-x-hidden">
      <SiteHeader />
      <Hero />
      <TrustSection />
      <StorySection />
      <HowItWorks />
      <FeaturesSection />
      <IntelligenceMap />
      <ImpactSection />
      <TechnologySection />
      <TestimonialsSection />
      <CtaSection />
      <SiteFooter />
    </main>
  );
}
