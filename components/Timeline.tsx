"use client";

import { Milestone } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import type { TimelineEvent } from "@/lib/types";

/** Vertical gold timeline with alternating cards. */
export function Timeline({ events }: { events: TimelineEvent[] }) {
  const { lang } = useLang();

  return (
    <section className="relative">
      <h2 className="mb-8 flex items-center gap-2 text-xl font-extrabold text-slate-50">
        <Milestone className="size-5 text-gold-400" />
        <span className="text-gold-400">{lang === "ar" ? "الخط الزمني" : "ציר הזמן"}</span>
      </h2>

      <div className="relative ms-3 border-s-2 border-gold-500/30 ps-6 sm:ms-6 sm:ps-10">
        {events.map((event, i) => (
          <div key={i} className="relative pb-10 last:pb-0">
            {/* Node */}
            <span className="absolute -start-[35px] top-1 flex size-3 items-center justify-center rounded-full border-2 border-gold-400 bg-night-950 shadow-glow sm:-start-[45px]" />

            <div className="group rounded-2xl border border-slate-800/80 bg-night-900/50 p-5 transition-all duration-300 hover:border-gold-500/35 hover:bg-night-800/50">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-lg bg-gold-500/15 px-3 py-1 text-xs font-extrabold text-gold-300">
                  {event.date}
                </span>
                <h3 className="font-extrabold text-slate-100 group-hover:text-gold-200">
                  {event.title[lang]}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-7 text-slate-400">{event.description[lang]}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}