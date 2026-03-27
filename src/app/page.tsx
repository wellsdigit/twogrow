import {
  CtaSection,
  FeaturesSection,
  HeroSection,
  LandingFooter,
  LandingHeader,
  PhilosophySection,
  TestimonialSection,
} from "@/components/landing";

export default function Home() {
  return (
    <div className="bg-[#eff2fb] text-[#1f2937]">
      <LandingHeader />

      <main>
        <HeroSection />
        <FeaturesSection />
        <PhilosophySection />
        <TestimonialSection />
        <CtaSection />
      </main>

      <LandingFooter />
    </div>
  );
}
