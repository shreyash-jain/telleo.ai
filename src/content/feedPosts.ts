import type { Post } from "./types";
import raw from "./feed-posts.json";

/**
 * Blog posts written in Vacademy (the Telleo blog engine, or by hand), downloaded before each build
 * by scripts/fetch-blog-feed.mjs. Each one is rendered by src/app/blog/[slug]/page.tsx; a post
 * written here by hand (a folder under src/app/blog/) always wins over a feed post with its slug.
 */
export interface FeedPostRaw {
  id: string;
  slug: string;
  url: string | null;
  title: string;
  excerpt: string | null;
  content_html: string | null;
  cover_image_url: string | null;
  author_name: string | null;
  category: string | null;
  tags: string[] | null;
  published_at: string | null;
  updated_at: string | null;
  seo_title: string | null;
  seo_description: string | null;
  reading_minutes: number | null;
}

export interface FeedPost extends Post {
  /** The post's id in Vacademy (its reader counter reports it). */
  id: string;
  /** The article body (HTML) as written in Vacademy. */
  html: string;
  cover: string | null;
  author: string | null;
}

const CATEGORIES: Post["category"][] = ["Guides", "Playbooks", "Pricing", "Compliance", "Voice AI"];

const day = (iso: string | null) => (iso && /^\d{4}-\d{2}-\d{2}/.test(iso) ? iso.slice(0, 10) : null);

/** The site's own categories only: anything else shows as Guides. */
const category = (c: string | null): Post["category"] =>
  CATEGORIES.find((x) => x.toLowerCase() === (c ?? "").trim().toLowerCase()) ?? "Guides";

const plain = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

export function toPost(p: FeedPostRaw): FeedPost {
  const published = day(p.published_at) ?? "2026-01-01";
  const updated = day(p.updated_at);
  const html = p.content_html ?? "";
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    seoTitle: p.seo_title ?? undefined,
    description: p.seo_description || p.excerpt || plain(html).slice(0, 160),
    category: category(p.category),
    keywords: (p.tags ?? []).filter(Boolean),
    published,
    updated: updated && updated > published ? updated : undefined,
    readMinutes: p.reading_minutes ?? Math.max(1, Math.round(plain(html).split(" ").length / 200)),
    html,
    cover: p.cover_image_url,
    author: p.author_name,
  };
}

export const FEED_POSTS_RAW = raw as FeedPostRaw[];

/** Feed posts whose slug is not taken by a hand-written post. */
export function feedPosts(ownSlugs: Set<string>): FeedPost[] {
  return FEED_POSTS_RAW.filter((p) => !ownSlugs.has(p.slug)).map(toPost);
}

/** h2 headings get ids (for the contents list); returns the html and the list. */
export function withHeadingIds(html: string): { html: string; toc: { id: string; label: string }[] } {
  const toc: { id: string; label: string }[] = [];
  const used = new Set<string>();
  const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (whole, attrs: string | undefined, inner: string) => {
    const label = plain(inner);
    const existing = /\sid="([^"]+)"/i.exec(attrs ?? "")?.[1];
    let id = existing ?? (label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section");
    if (!existing) {
      let n = 2;
      const base = id;
      while (used.has(id)) id = `${base}-${n++}`;
    }
    used.add(id);
    if (label) toc.push({ id, label });
    return existing ? whole : `<h2${attrs ?? ""} id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}
