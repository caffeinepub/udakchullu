import type { Article } from "../backend";

interface BreakingNewsTickerProps {
  articles: Article[];
}

export function BreakingNewsTicker({ articles }: BreakingNewsTickerProps) {
  if (articles.length === 0) return null;

  const headlines = articles.map((a) => a.title).join("   •   ");

  return (
    <div className="bg-[oklch(var(--news-ticker))] text-white flex items-center h-9 overflow-hidden">
      <div className="flex-shrink-0 flex items-center gap-2 px-3 bg-[oklch(0.12_0.03_233)] h-full">
        <span className="text-xs font-black tracking-widest text-white uppercase">
          Breaking
        </span>
        <span className="text-xs font-black tracking-widest uppercase">
          News
        </span>
      </div>
      <div className="flex-shrink-0 flex items-center px-2 bg-[oklch(var(--news-red))] h-full">
        <span className="text-xs font-bold uppercase tracking-wide">LIVE</span>
      </div>
      <div className="flex-1 overflow-hidden relative h-full flex items-center">
        <div className="animate-ticker-scroll whitespace-nowrap text-sm font-medium text-white/90 pl-4">
          {headlines} • {headlines}
        </div>
      </div>
    </div>
  );
}
