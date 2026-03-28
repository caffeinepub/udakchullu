import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { Category } from "../backend";
import { AdminPanel } from "../components/AdminPanel";
import { BreakingNewsTicker } from "../components/BreakingNewsTicker";
import { CategorySection } from "../components/CategorySection";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { HeroSection } from "../components/HeroSection";
import { VideoNewsSection } from "../components/VideoNewsSection";
import {
  useArticlesByCategory,
  useBreakingNews,
  useFeaturedArticles,
  useIsAdmin,
  useVideoNews,
} from "../hooks/useQueries";

export function HomePage() {
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("home");

  const { data: breakingNews = [], isLoading: breakingLoading } =
    useBreakingNews();
  const { data: featured = [], isLoading: featuredLoading } =
    useFeaturedArticles();
  const { data: politics = [] } = useArticlesByCategory(Category.Politics);
  const { data: sports = [] } = useArticlesByCategory(Category.Sports);
  const { data: entertainment = [] } = useArticlesByCategory(
    Category.Entertainment,
  );
  const { data: technology = [] } = useArticlesByCategory(Category.Technology);
  const { data: videos = [] } = useVideoNews();
  const { data: isAdmin = false } = useIsAdmin();

  const isInitialLoading = featuredLoading || breakingLoading;

  // Filter articles by active category
  const getCategoryArticles = () => {
    switch (activeCategory) {
      case "Politics":
        return politics;
      case "Sports":
        return sports;
      case "Entertainment":
        return entertainment;
      case "Technology":
        return technology;
      case "Video":
        return videos;
      default:
        return null; // show all
    }
  };

  const filteredCategoryArticles = getCategoryArticles();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header
        onAdminClick={() => setAdminOpen(true)}
        isAdmin={isAdmin}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <BreakingNewsTicker articles={breakingNews} />

      <main className="flex-1">
        {isInitialLoading ? (
          <div
            className="max-w-[1200px] mx-auto px-4 py-6 space-y-6"
            data-ocid="homepage.loading_state"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">
              <Skeleton className="h-[440px] rounded-xl" />
              <Skeleton className="h-[440px] rounded-xl" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-64 rounded-xl" />
              ))}
            </div>
          </div>
        ) : activeCategory === "home" ? (
          <>
            {/* Hero */}
            <HeroSection
              featured={featured}
              trending={[
                ...politics,
                ...sports,
                ...entertainment,
                ...technology,
              ].slice(0, 4)}
            />

            {/* Category grids */}
            <div className="max-w-[1200px] mx-auto px-4">
              <CategorySection title="Politics" articles={politics} />
              <CategorySection title="Sports" articles={sports} />
              <CategorySection title="Entertainment" articles={entertainment} />
              <CategorySection title="Technology" articles={technology} />
              <VideoNewsSection videos={videos} />
            </div>
          </>
        ) : activeCategory === "Video" ? (
          <div className="max-w-[1200px] mx-auto px-4 py-6">
            <VideoNewsSection videos={filteredCategoryArticles || []} />
          </div>
        ) : (
          <div className="max-w-[1200px] mx-auto px-4 py-6">
            <CategorySection
              title={activeCategory}
              articles={(filteredCategoryArticles || [])
                .concat(
                  // Pad with featured if few results
                  (filteredCategoryArticles || []).length < 3
                    ? featured.slice(0, 3)
                    : [],
                )
                .slice(0, 9)}
            />
          </div>
        )}
      </main>

      <Footer />

      <AdminPanel open={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  );
}
