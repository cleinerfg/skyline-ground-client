import { Link } from "react-router-dom";
import { Building2 } from "lucide-react";

export default function Brand() {
    return (
        <Link
            to="/"
            className="flex items-center gap-2 font-semibold tracking-tight text-foreground"
        >
      <span className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <Building2 className="size-4" />
      </span>
            <span>Skyline Ground</span>
        </Link>
    )
}