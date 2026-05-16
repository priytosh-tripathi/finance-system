import Link from "next/link";
import { Play } from "lucide-react";
import { MarketingNav } from "@/components/landing/marketing-nav";
import { Hero } from "@/components/landing/hero";
import { StatsStrip } from "@/components/landing/stats-strip";
import { FeatureGrid } from "@/components/landing/feature-grid";
import { HowItWorks } from "@/components/landing/how-it-works";
import { PricingTeaser } from "@/components/landing/pricing-teaser";
import { Testimonials } from "@/components/landing/testimonials";
import { CtaSection } from "@/components/landing/cta-section";
import { MarketingFooter } from "@/components/landing/marketing-footer";

export default function LandingPage() {
  return (
    <>
      <MarketingNav />
      <Hero />
      <StatsStrip />
      <FeatureGrid />
      <HowItWorks />
      <PricingTeaser />
      <Testimonials />
      <CtaSection />
      <MarketingFooter />

      {/* Floating demo button */}
      <Link
        href="/dashboard"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full gradient-orange px-4 py-2.5 text-sm font-semibold text-black shadow-[0_12px_30px_-8px_rgba(245,158,11,0.7)] transition hover:scale-105"
      >
        <Play size={14} /> View Dashboard Demo
      </Link>
    </>
  );
}
