"use client";

import { useState } from "react";
import { ExternalLink, MonitorPlay, Play } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { cn } from "@/lib/utils";

function embedUrl(id: string) {
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1&color=white`;
}

/**
 * Responsive, professional YouTube player with graceful fallbacks:
 * - empty id   → styled placeholder + search link
 * - load error → overlay prompting to open on YouTube
 */
export function VideoPlayer({ videoId, title }: { videoId: string; title: string }) {
  const { t } = useLang();
  const [failed, setFailed] = useState(false);

  const watchUrl = videoId
    ? `https://www.youtube.com/watch?v=${videoId}`
    : `https://www.youtube.com/results?search_query=${encodeURIComponent(title)}`;

  return (
    <section className="overflow-hidden rounded-3xl border border-gold-500/15 bg-night-900/60 shadow-card backdrop-blur">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gold-500/10 px-5 py-4">
        <span className="inline-flex items-center gap-2 font-extrabold text-gold-300">
          <MonitorPlay className="size-5" />
          {t("story.video")}
        </span>
        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/25 px-3.5 py-1.5 text-xs font-bold text-slate-300 transition-colors hover:border-gold-400 hover:text-gold-300"
        >
          <ExternalLink className="size-3.5" />
          {t("story.watchYoutube")}
        </a>
      </div>

      <div className="relative aspect-video w-full bg-night-950">
        {videoId && !failed ? (
          <iframe
            src={embedUrl(videoId)}
            title={title}
            className="absolute inset-0 size-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex size-16 items-center justify-center rounded-full border border-gold-500/25 bg-night-800/80">
              <Play className="size-7 text-gold-400" />
            </span>
            <p className="max-w-md text-sm leading-7 text-slate-400">
              {failed ? title : t("story.videoPlaceholder")}
            </p>
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "rounded-full bg-gold-500 px-5 py-2 text-sm font-extrabold text-night-950 shadow-glow transition-transform hover:scale-105",
              )}
            >
              {t("story.watchYoutube")}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}