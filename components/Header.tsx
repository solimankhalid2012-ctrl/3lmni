"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, Trophy, X } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { BrandIcon } from "@/components/Icon";
import { cn } from "@/lib/utils";

/** Sticky glassmorphism header with navigation + language switcher. */
export function Header() {
  const { t, lang } = useLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/categories", label: t("nav.categories") },
    { href: "/search", label: t("nav.search") },
    { href: "/quiz", label: t("nav.quiz") },
  ];

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-night-950 shadow-glow transition-transform duration-300 group-hover:scale-105">
            <BrandIcon className="size-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold text-gold-300 sm:text-base">
              OpenCod <span className="text-slate-100">History</span>
            </span>
            <span className="block text-[11px] font-semibold text-slate-400">
              {t("appName")}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-bold transition-colors duration-200",
                isActive(link.href)
                  ? "bg-gold-500/15 text-gold-300"
                  : "text-slate-300 hover:bg-night-700/60 hover:text-gold-200",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/search"
            className="hidden size-10 items-center justify-center rounded-full border border-gold-500/20 text-slate-300 transition-colors hover:border-gold-400 hover:text-gold-300 sm:flex"
            aria-label={t("nav.search")}
          >
            <Search className="size-4" />
          </Link>
          <LanguageSwitcher />
          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-lg border border-gold-500/20 text-slate-200 md:hidden"
            aria-label={t("nav.menu")}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile panel */}
      <div
        className={cn(
          "grid overflow-hidden transition-all duration-300 md:hidden",
          open ? "grid-rows-[1fr] border-t border-gold-500/10" : "grid-rows-[0fr]",
        )}
      >
        <nav className="min-h-0" aria-label="Mobile">
          <ul className="space-y-1 px-4 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold",
                    isActive(link.href)
                      ? "bg-gold-500/15 text-gold-300"
                      : "text-slate-300 hover:bg-night-700/50",
                  )}
                >
                  {link.href === "/search" && <Search className="size-4" />}
                  {link.href === "/quiz" && <Trophy className="size-4" />}
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2 text-center text-[11px] text-slate-500">
              {lang === "ar" ? "🌙 تجربة تاريخية عربية" : "חווייה היסטורית בעברית"}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}