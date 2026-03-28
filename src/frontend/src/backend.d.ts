import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Article {
    id: bigint;
    title: string;
    isBreaking: boolean;
    author: string;
    imageUrl: string;
    isFeatured: boolean;
    timestamp: Time;
    excerpt: string;
    category: Category;
    videoDuration?: bigint;
    videoUrl?: string;
}
export type Time = bigint;
export interface UserProfile {
    name: string;
}
export enum Category {
    Technology = "Technology",
    Entertainment = "Entertainment",
    Video = "Video",
    Politics = "Politics",
    Sports = "Sports"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addArticle(article: Article): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteArticle(id: bigint): Promise<void>;
    getAllArticles(): Promise<Array<Article>>;
    getArticle(id: bigint): Promise<Article>;
    getArticlesByCategory(category: Category): Promise<Array<Article>>;
    getBreakingNews(): Promise<Array<Article>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedArticles(): Promise<Array<Article>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getVideoNews(): Promise<Array<Article>>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateArticle(article: Article): Promise<void>;
}
