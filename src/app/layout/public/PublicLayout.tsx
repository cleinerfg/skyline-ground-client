import { Outlet } from "react-router-dom"

import { PublicFooter } from "@/app/layout/public/components/PublicFooter.tsx"
import { PublicHeader } from "@/app/layout/public/components/PublicHeader.tsx"

export function PublicLayout() {
    return (
        <div className="flex min-h-svh flex-col bg-background text-foreground">
            <PublicHeader />
            <main className="flex-1">
                <Outlet />
            </main>
            <PublicFooter />
        </div>
    )
}
