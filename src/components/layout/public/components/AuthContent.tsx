import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface AuthContentProps {
  title: string;
  description: string;
  footerText: string;
  footerLinkText: string;
  footerTo: string;
  children: ReactNode;
}

export function AuthContent({
  title,
  description,
  footerText,
  footerLinkText,
  footerTo,
  children,
}: AuthContentProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>

      {children}

      <p className="text-center text-sm text-muted-foreground">
        {footerText}{" "}
        <Link
          to={footerTo}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {footerLinkText}
        </Link>
      </p>
    </div>
  );
}