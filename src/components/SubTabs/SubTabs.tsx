import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

import { SubTabLink } from "./SubTabLink";

export interface SubTabItem {
  to: string;
  label: string;
}

interface SubTabsProps {
  items: SubTabItem[];
  "aria-label": string;
}

export function SubTabs({ items, "aria-label": ariaLabel }: SubTabsProps) {
  return (
    <nav aria-label={ariaLabel} className="relative mb-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.75 bg-border"
      />

      <Carousel
        opts={{
          align: "start",
          dragFree: true,
          containScroll: "trimSnaps",
        }}
        className="w-full"
      >
        <CarouselContent className="ml-0">
          {items.map(({ to, label }) => (
            <CarouselItem key={to} className="basis-auto pl-0">
              <SubTabLink to={to} label={label} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </nav>
  );
}
