import { Clock, User } from "lucide-react";
import type { Article } from "../backend";

interface CategorySectionProps {
  title: string;
  articles: Article[];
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

function ArticleCard({ article }: { article: Article }) {
  return (
    <div className="bg-card rounded-xl shadow-card overflow-hidden cursor-pointer group hover:shadow-md transition-shadow">
      <div className="relative overflow-hidden aspect-[16/10]">
        <img
          src={
            article.imageUrl ||
            `https://picsum.photos/seed/${Number(article.id)}/400/250`
          }
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute top-3 left-3 bg-[oklch(var(--news-red))] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
          {article.category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-foreground text-sm leading-snug line-clamp-2 mb-2 group-hover:text-[oklch(var(--news-red))] transition-colors">
          {article.title}
        </h3>
        <p className="text-muted-foreground text-xs line-clamp-2 mb-3">
          {article.excerpt}
        </p>
        <div className="flex items-center gap-3 text-muted-foreground text-xs">
          <span className="flex items-center gap-1">
            <User size={11} />
            {article.author}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {timeAgo(article.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function CategorySection({ title, articles }: CategorySectionProps) {
  const items = articles.slice(0, 3);

  return (
    <section className="mb-8">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-1 h-6 bg-[oklch(var(--news-red))] rounded-full" />
        <h2 className="text-foreground font-black text-xl uppercase tracking-wide">
          {title}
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
          data-ocid="category.empty_state"
        >
          No articles in {title} yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((article, i) => (
            <div key={String(article.id)} data-ocid={`category.item.${i + 1}`}>
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
