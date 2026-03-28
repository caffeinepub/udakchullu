import { Clock, User } from "lucide-react";
import type { Article } from "../backend";

interface HeroSectionProps {
  featured: Article[];
  trending: Article[];
}

function timeAgo(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  const diff = Date.now() - ms;
  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor(diff / 60_000);
  if (hours >= 24) return `${Math.floor(hours / 24)}d ago`;
  if (hours >= 1) return `${hours}h ago`;
  return `${minutes}m ago`;
}

export function HeroSection({ featured, trending }: HeroSectionProps) {
  const hero = featured[0];
  const trendItems = trending.slice(0, 4);

  if (!hero) return null;

  return (
    <section
      className="max-w-[1200px] mx-auto px-4 py-6"
      data-ocid="hero.section"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
        {/* Main hero card */}
        <div
          className="relative rounded-xl overflow-hidden shadow-card group cursor-pointer"
          data-ocid="hero.card"
        >
          <div className="aspect-[16/9] lg:aspect-auto lg:h-[440px]">
            <img
              src={
                hero.imageUrl ||
                `https://picsum.photos/seed/${Number(hero.id)}/800/500`
              }
              alt={hero.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-block bg-[oklch(var(--news-red))] text-white text-xs font-bold px-2.5 py-1 rounded uppercase tracking-wide mb-3">
              {hero.category}
            </span>
            <h1 className="text-white font-black text-xl md:text-2xl lg:text-3xl leading-tight mb-3 line-clamp-3">
              {hero.title}
            </h1>
            <div className="flex items-center gap-4 text-white/70 text-sm mb-4">
              <span className="flex items-center gap-1.5">
                <User size={13} />
                {hero.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} />
                {timeAgo(hero.timestamp)}
              </span>
            </div>
            <button
              type="button"
              className="bg-[oklch(var(--news-red))] hover:bg-[oklch(0.4_0.195_27)] text-white text-sm font-semibold px-5 py-2 rounded transition-colors"
            >
              Read More
            </button>
          </div>
        </div>

        {/* Trending sidebar */}
        <aside className="bg-card rounded-xl shadow-card overflow-hidden">
          <div className="bg-[oklch(var(--news-navy))] px-4 py-3">
            <h2 className="text-white font-black text-sm uppercase tracking-widest">
              Trending Headlines
            </h2>
          </div>
          <div className="divide-y divide-border">
            {trendItems.map((article, i) => (
              <div
                key={String(article.id)}
                className="flex gap-3 p-4 cursor-pointer hover:bg-muted/50 transition-colors"
                data-ocid={`hero.item.${i + 1}`}
              >
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[oklch(var(--news-red))]/10 text-[oklch(var(--news-red))] font-black text-sm flex items-center justify-center">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <span className="text-[oklch(var(--news-red))] text-xs font-bold uppercase block mb-1">
                    {article.category}
                  </span>
                  <p className="text-foreground font-semibold text-sm leading-snug line-clamp-2">
                    {article.title}
                  </p>
                  <span className="text-muted-foreground text-xs mt-1 block">
                    {timeAgo(article.timestamp)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
