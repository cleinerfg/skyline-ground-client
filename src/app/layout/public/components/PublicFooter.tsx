import { Separator } from "@/components/ui/separator.tsx"
import Brand from "@/app/layout/public/components/Brand.tsx"

export function PublicFooter() {
    return (
        <footer className="border-t border-border bg-muted/30">
            <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
                <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
                    <Brand />

                    <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                        Real estate project management, costs, capital injections and
                        construction steps in one place.
                    </p>
                </div>

                <Separator className="my-8" />

                <div
                    className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} Skyline Ground. All rights reserved.
                    </p>

                    <p className="text-xs text-muted-foreground">
                        Built for smarter real estate management.
                    </p>
                </div>
            </div>
        </footer>
    )
}
