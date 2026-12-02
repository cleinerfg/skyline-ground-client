import { DashboardPreview } from "./DashBoardPreview";
import { HeroContent } from "./HeroContent";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute -top-32 inset-x-0 mx-auto h-96 w-3/4 rounded-full bg-primary/15 blur-3xl" />
      <HeroContent />
      <DashboardPreview />
    </section>
  );
}
