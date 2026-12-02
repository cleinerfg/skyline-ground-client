import Hero from "./Hero";
import Features from "./Features";
import ApprovalWorkflow from "./ApprovalWorkflow";
import AccessAuditSection from "./AccessAudit";
import TechStack from "./TechStack";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Hero />
      <Features />
      <ApprovalWorkflow />
      <AccessAuditSection />
      <TechStack />
    </div>
  );
}
