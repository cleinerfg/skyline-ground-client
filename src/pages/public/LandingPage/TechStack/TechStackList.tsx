import { Badge } from "@/components/ui/badge";

export interface TechItem {
  id: string;
  label: string;
}

const DEFAULT_STACK: TechItem[] = [
  { id: "java", label: "Java" },
  { id: "spring-boot", label: "Spring Boot" },
  { id: "postgresql", label: "PostgreSQL" },
  { id: "react", label: "React" },
  { id: "typescript", label: "TypeScript" },
  { id: "vite", label: "Vite" },
  { id: "tailwind", label: "Tailwind CSS" },
  { id: "shadcn", label: "shadcn/ui" },
];

interface TechStackListProps {
  stack?: TechItem[];
}

export function TechStackList({ stack = DEFAULT_STACK }: TechStackListProps) {
  return (
    <div className="mt-8 flex flex-wrap justify-center gap-2">
      {stack.map((tech) => (
        <Badge variant="outline" className="px-3 py-1 text-sm">
          {tech.label}
        </Badge>
      ))}
    </div>
  );
}
