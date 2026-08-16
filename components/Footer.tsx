"use client";

import Link from "next/link";
import { Feather, Heart } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { categories } from "@/lib/data";

/** Footer with category map + credits. */
export function Footer() {
  const { t, lang } = useLang();

  return (
    <footer className="mt-auto border-t border-gold-500/10 bg-night-900/80">
      <div className="gold-hairline" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-gold-300 to-gold-600 text-night-950">
              <Feather className="size-4" />
            </span>
            <span className="text-base font-extrabold text-gold-300">
              OpenCod <span className="text-slate-100">History</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">{t("footer.about")}</p>
        </div>

        {/* Categories */}
        <nav aria-label={t("footer.explore")}>
          <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-gold-400">
            {t("footer.explore")}
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/categories/${cat.slug}`}
                  className="text-sm text-slate-400 transition-colors hover:text-gold-300"
                >
                  {cat.name[lang]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Resources */}
        <nav aria-label={t("footer.resources")}>
          <h3 className="mb-4 text-sm font-extrabold uppercase tracking-wider text-gold-400">
            {t("footer.resources")}
          </h3>
          <ul className="space-y-2">
            <li>
              <Link href="/search" className="text-sm text-slate-400 transition-colors hover:text-gold-300">
                {t("nav.search")}
              </Link>
            </li>
            <li>
              <Link href="/quiz" className="text-sm text-slate-400 transition-colors hover:text-gold-300">
                {t("footer.quizSection")}
              </Link>
            </li>
          </ul>
          <p className="mt-6 flex items-center gap-1.5 text-xs text-slate-500">
            <Heart className="size-3.5 text-gold-500" />
            {t("footer.madeWith")} · © 2026 OpenCod
          </p>
        </nav>
      </div>
    </footer>
  );
}