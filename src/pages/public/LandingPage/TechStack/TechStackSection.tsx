import { Code2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TechStackList } from "./TechStackList";

export function TechStackSection() {
  return (
    <section id="stack" className="border-y py-16">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Badge variant="secondary">
          <Code2 className="mr-1 h-3 w-3" /> Built with
        </Badge>
        <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
          A full-stack project, end to end
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          A Spring Boot API backed by PostgreSQL and a React + TypeScript
          client, designed around a relational model with roles, reviews and
          history.
        </p>

        <TechStackList />
      </div>
    </section>
  );
}
