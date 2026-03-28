import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Category } from "../backend";
import type { Article } from "../backend";
import {
  mockArticles,
  mockBreakingNews,
  mockFeaturedArticles,
  mockVideoNews,
} from "../data/mockData";
import { useActor } from "./useActor";

function toArticle(a: any): Article {
  return a as Article;
}

export function useAllArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles"],
    queryFn: async () => {
      if (!actor) return mockArticles.map(toArticle);
      try {
        const result = await actor.getAllArticles();
        return result.length > 0 ? result : mockArticles.map(toArticle);
      } catch {
        return mockArticles.map(toArticle);
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useArticlesByCategory(category: Category) {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles", "category", category],
    queryFn: async () => {
      if (!actor)
        return mockArticles
          .filter((a) => a.category === category)
          .map(toArticle);
      try {
        const result = await actor.getArticlesByCategory(category);
        return result.length > 0
          ? result
          : mockArticles.filter((a) => a.category === category).map(toArticle);
      } catch {
        return mockArticles
          .filter((a) => a.category === category)
          .map(toArticle);
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useFeaturedArticles() {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles", "featured"],
    queryFn: async () => {
      if (!actor) return mockFeaturedArticles.map(toArticle);
      try {
        const result = await actor.getFeaturedArticles();
        return result.length > 0 ? result : mockFeaturedArticles.map(toArticle);
      } catch {
        return mockFeaturedArticles.map(toArticle);
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useBreakingNews() {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles", "breaking"],
    queryFn: async () => {
      if (!actor) return mockBreakingNews.map(toArticle);
      try {
        const result = await actor.getBreakingNews();
        return result.length > 0 ? result : mockBreakingNews.map(toArticle);
      } catch {
        return mockBreakingNews.map(toArticle);
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useVideoNews() {
  const { actor, isFetching } = useActor();
  return useQuery<Article[]>({
    queryKey: ["articles", "video"],
    queryFn: async () => {
      if (!actor) return mockVideoNews.map(toArticle);
      try {
        const result = await actor.getVideoNews();
        return result.length > 0 ? result : mockVideoNews.map(toArticle);
      } catch {
        return mockVideoNews.map(toArticle);
      }
    },
    enabled: !isFetching,
    staleTime: 30_000,
  });
}

export function useAddArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (article: Article) => {
      if (!actor) throw new Error("Not connected");
      return actor.addArticle(article);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useUpdateArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (article: Article) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateArticle(article);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useDeleteArticle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteArticle(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["articles"] });
    },
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      try {
        return await actor.isCallerAdmin();
      } catch {
        return false;
      }
    },
    enabled: !isFetching,
  });
}
