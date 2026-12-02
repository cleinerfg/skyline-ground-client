import {
  Building2,
  Layers,
  Wallet,
  Landmark,
  HardHat,
  Paperclip,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FeatureCard } from "./FeatureCard";

const features = [
  {
    icon: Building2,
    title: "Project Management",
    description:
      "Plan, activate, pause and complete real estate projects with expected and actual dates, all in one place.",
  },
  {
    icon: Layers,
    title: "Property Portfolio",
    description:
      "Organize homes, apartments, kitnets, commercial, industrial units and buildings inside each project.",
  },
  {
    icon: Wallet,
    title: "Multi-level Costs",
    description:
      "Register costs at the project, property and construction-step level.",
  },
  {
    icon: Landmark,
    title: "Capital Injection",
    description:
      "Record every contribution and keep investors aligned with a reviewed history.",
  },
  {
    icon: HardHat,
    title: "Construction Steps",
    description:
      "Break each property into steps, track their status and compare expected vs. actual completion.",
  },
  {
    icon: Paperclip,
    title: "Documents & Attachments",
    description:
      "Attach files to projects, properties, steps, costs and capital injections to keep evidence next to the numbers.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="w-full bg-muted/30 py-24 border-t">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary">Features</Badge>
          <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Everything you needs
          </h2>
          <p className="mt-4 text-muted-foreground">
            From the first brick to the final delivery, manage the full
            lifecycle of your projects.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
