import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu } from "lucide-react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button.tsx";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet.tsx";
import { Brand } from "@/components/Brand.tsx";
import { LanguageSwitcher } from "@/app/layout/public/components/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

const navItems = [
  { labelKey: "header.nav.features", href: "/#features" },
  { labelKey: "header.nav.approval", href: "/#approval" },
  { labelKey: "header.nav.access", href: "/#access" },
  { labelKey: "header.nav.stack", href: "/#stack" },
] as const;

export function PublicHeader() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur
             supports-backdrop-filter:bg-background/60"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Brand />

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t(item.labelKey)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost">
            <NavLink to="/login">{t("header.signIn")}</NavLink>
          </Button>
          <Button>
            <NavLink to="/register">{t("header.getStarted")}</NavLink>
          </Button>

          <div className="flex items-center gap-1">
            <LanguageSwitcher />
            <ThemeSwitcher />
          </div>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={t("header.openMenu")}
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
                  {t(item.labelKey)}
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 px-4">
              <Button variant="outline">
                <Link to="/login" onClick={() => setOpen(false)}>
                  {t("header.signIn")}
                </Link>
              </Button>
              <Button>
                <Link to="/register" onClick={() => setOpen(false)}>
                  {t("header.getStarted")}
                </Link>
              </Button>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-border px-4 pt-4">
              <ThemeSwitcher />
              <LanguageSwitcher />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
