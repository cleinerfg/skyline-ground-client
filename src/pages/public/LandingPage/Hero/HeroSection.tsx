import { Section } from "../Section";
import { DashboardPreview } from "./DashBoardPreview";
import { HeroContent } from "./HeroContent";

export function HeroSection() {
  return (
    <Section className="relative isolate overflow-hidden">
      {/* Background effects */}
      <div className="pointer-events-none absolute -top-32 inset-x-0 -z-10 mx-auto h-96 w-3/4 rounded-full bg-primary/15 blur-3xl" />
      <HeroContent />
      <DashboardPreview />
    </Section>
  );
}
