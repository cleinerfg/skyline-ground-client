import { useState } from "react"
import { Link, NavLink } from "react-router-dom"
import { Menu } from "lucide-react"

import { Button } from "@/components/ui/button.tsx"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, } from "@/components/ui/sheet.tsx"
import Brand from "@/app/layout/public/components/Brand.tsx";

const navItems = [
    { label: "Features", href: "/#features" },
    { label: "Approval", href: "/#approval" },
    { label: "Access", href: "/#access" },
    { label: "Stack", href: "/#stack" },
]

export function PublicHeader() {
    const [open, setOpen] = useState(false)

    return (
        <header
            className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur
             supports-backdrop-filter:bg-background/60">
            <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
                <Brand />

                <nav className="hidden items-center gap-6 md:flex">
                    {navItems.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                <div className="hidden items-center gap-2 md:flex">
                    <Button variant="ghost">
                        <NavLink to="/login">Sign in</NavLink>
                    </Button>
                    <Button>
                        <NavLink to="/register">Get started</NavLink>
                    </Button>
                </div>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            aria-label="Open menu"
                        >
                            <Menu className="size-5" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-72 bg-background">
                        <SheetHeader>
                            <SheetTitle>
                                <Brand />
                            </SheetTitle>
                        </SheetHeader>
                        <div className="mt-6 flex flex-col gap-1 px-4">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                        <div className="mt-6 flex flex-col gap-2 px-4">
                            <Button variant="outline">
                                <Link to="/login" onClick={() => setOpen(false)}>
                                    Sign in
                                </Link>
                            </Button>
                            <Button>
                                <Link to="/register" onClick={() => setOpen(false)}>
                                    Get started
                                </Link>
                            </Button>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </header>
    )
}
