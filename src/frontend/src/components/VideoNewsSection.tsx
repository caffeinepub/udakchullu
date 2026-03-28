import { Clock, Play } from "lucide-react";
import type { Article } from "../backend";

interface VideoNewsSectionProps {
  videos: Article[];
}

function formatDuration(seconds: bigint): string {
  const s = Number(seconds);
  const m = Math.floor(s / 60);
  const remaining = s % 60;
  return `${m}:${remaining.toString().padStart(2, "0")}`;
}

function timeAgo(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  const diff = Date.now() - ms;
  const hours = Math.floor(diff / 3_600_000);
  if (hours >= 24) return `${Math.floor(hours / 24)}d ago`;
  if (hours >= 1) return `${hours}h ago`;
  return `${Math.floor(diff / 60_000)}m ago`;
}

export function VideoNewsSection({ videos }: VideoNewsSectionProps) {
  const items = videos.slice(0, 4);

  return (
    <section className="mb-10" data-ocid="video.section">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-6 bg-[oklch(var(--news-red))] rounded-full" />
        <h2 className="text-foreground font-black text-xl uppercase tracking-wide">
          Video News
        </h2>
        <div className="flex-1 h-px bg-border" />
        <button
          type="button"
          className="text-[oklch(var(--news-red))] text-xs font-bold uppercase tracking-wide hover:underline"
        >
          View All →
        </button>
      </div>

      {items.length === 0 ? (
        <div
          className="text-center py-12 text-muted-foreground text-sm"
          data-ocid="video.empty_state"
        >
          No video news available.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((video, i) => (
            <div
              key={String(video.id)}
              className="bg-card rounded-xl shadow-card overflow-hidden cursor-pointer group hover:shadow-md transition-shadow"
              data-ocid={`video.item.${i + 1}`}
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={
                    video.imageUrl ||
                    `https://picsum.photos/seed/vid${Number(video.id)}/400/225`
                  }
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-[oklch(var(--news-red))] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play
                      size={20}
                      fill="white"
                      className="text-white ml-0.5"
                    />
                  </div>
                </div>
                {video.videoDuration && (
                  <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                    {formatDuration(video.videoDuration)}
                  </span>
                )}
              </div>
              <div className="p-3">
                <p className="font-bold text-foreground text-sm leading-snug line-clamp-2 mb-2 group-hover:text-[oklch(var(--news-red))] transition-colors">
                  {video.title}
                </p>
                <div className="flex items-center gap-1 text-muted-foreground text-xs">
                  <Clock size={11} />
                  {timeAgo(video.timestamp)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
