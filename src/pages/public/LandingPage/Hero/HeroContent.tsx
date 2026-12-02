import { ArrowRight, SquareArrowRightEnter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export function HeroContent() {
  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-20 text-center">
      <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
        Build smarter with <br />
        <span className="bg-linear-to-r from-primary to-primary/50 bg-clip-text text-transparent">
          Skyline Ground
        </span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
        Manage projects, properties, costs, capital injections and construction
        steps, with team roles and an approval workflow that keeps every number
        trustworthy.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button size="lg">
          <Link to="/register" className="flex items-center gap-1">
            Get started <ArrowRight />
          </Link>
        </Button>

        <Button size="lg" variant="outline">
          <Link to="/login" className="flex items-center gap-1">
            Sign in <SquareArrowRightEnter />
          </Link>
        </Button>
      </div>
    </div>
  );
}
