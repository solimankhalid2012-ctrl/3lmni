"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

/**
 * Instant real-time search input.
 * Navigates to /search?q=… (debounced) while keeping the caret in place.
 */
export function SearchBar({
  initial = "",
  autoFocus = false,
  big = false,
  className,
}: {
  initial?: string;
  autoFocus?: boolean;
  big?: boolean;
  className?: string;
}) {
  const { t } = useLang();
  const router = useRouter();
  const [value, setValue] = useState(initial);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      if (value.trim()) params.set("q", value.trim());
      else params.delete("q");
      const qs = params.toString();
      router.replace(qs ? `/search?${qs}` : "/search", { scroll: false });
    }, 300);
    return () => window.clearTimeout(timeout);
  }, [value, router]);

  return (
    <div className={cn("relative w-full", className)}>
      <Search
        className={cn(
          "pointer-events-none absolute top-1/2 -translate-y-1/2 text-gold-400",
          big ? "start-5 size-5" : "start-4 size-4",
        )}
      />
      <input
        type="search"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => setValue(e.target.value)}
        placeholder={t("hero.searchPlaceholder")}
        aria-label={t("nav.search")}
        className={cn(
          "w-full rounded-2xl border border-gold-500/20 bg-night-800/70 text-slate-100 shadow-card outline-none backdrop-blur transition-all duration-300 placeholder:text-slate-500 focus:border-gold-400/60 focus:shadow-glow",
          big ? "py-4 pe-12 ps-13 text-base" : "py-2.5 pe-10 ps-11 text-sm",
        )}
      />
      {value && (
        <button
          type="button"
          onClick={() => setValue("")}
          className={cn(
            "absolute top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 transition-colors hover:bg-night-700 hover:text-gold-300",
            big ? "end-4" : "end-3",
          )}
          aria-label="Clear"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}