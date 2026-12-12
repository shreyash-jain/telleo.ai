import type { Post } from "./types";
import { POSTS_A } from "./posts-a";
import { POSTS_B } from "./posts-b";
import { POSTS_C } from "./posts-c";
import { POSTS_D } from "./posts-d";

/** Every blog post. Each entry needs a folder at src/app/blog/<slug>/page.tsx. */
export const POSTS: Post[] = [...POSTS_A, ...POSTS_B, ...POSTS_C, ...POSTS_D].sort((a, b) => b.published.localeCompare(a.published));

export const postPath = (slug: string) => `/blog/${slug}/`;
export const findPost = (slug: string) => POSTS.find((p) => p.slug === slug);

/** "12 December 2026" (en-IN, UTC so the build machine's timezone never shifts the day). */
export const formatPostDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
/** The date a listing shows: the last update if there was one, else the publish date. */
export const postDate = (p: Post) => p.updated ?? p.published;
export const postDateLabel = (p: Post) => (p.updated ? `Updated ${formatPostDate(p.updated)}` : formatPostDate(p.published));
