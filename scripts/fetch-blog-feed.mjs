// Downloads the blog posts written in Vacademy (CustomInsti -> Blog -> Websites -> Telleo) before
// `next build`, into src/content/feed-posts.json, which src/content/feedPosts.ts turns into posts.
//
// VACADEMY_BLOG_FEED_URL is set in Cloudflare Pages (Settings -> Variables and Secrets). Without it
// (a laptop) the file becomes an empty list and the site builds with its own posts only.
//
// If the feed is set but cannot be read, the build STOPS: Cloudflare then keeps the last good
// deployment live, instead of publishing the site with every Vacademy post missing.
import { writeFileSync } from "node:fs";

const OUT = new URL("../src/content/feed-posts.json", import.meta.url);
const url = (process.env.VACADEMY_BLOG_FEED_URL || "").trim();

if (!url) {
  writeFileSync(OUT, "[]\n");
  console.log("blog feed: VACADEMY_BLOG_FEED_URL not set, no Vacademy posts");
  process.exit(0);
}

let feed;
for (let attempt = 1; attempt <= 3; attempt++) {
  try {
    const res = await fetch(url, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(30_000) });
    if (!res.ok) throw new Error(`answered ${res.status}`);
    feed = await res.json();
    break;
  } catch (err) {
    console.error(`blog feed: attempt ${attempt} failed: ${err.message}`);
    if (attempt === 3) {
      console.error("blog feed: could not read the feed, stopping the build so the live site stays as it is");
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, 3000 * attempt));
  }
}

if (!feed || !Array.isArray(feed.posts)) {
  console.error("blog feed: unexpected answer (no posts list), stopping the build");
  process.exit(1);
}

const keep = [
  "id", "slug", "url", "title", "excerpt", "content_html", "cover_image_url", "author_name", "category", "tags",
  "published_at", "updated_at", "seo_title", "seo_description", "reading_minutes",
];
const posts = feed.posts
  .filter((p) => p && typeof p.slug === "string" && /^[a-z0-9][a-z0-9-]*$/.test(p.slug) && p.title)
  .map((p) => Object.fromEntries(keep.map((k) => [k, p[k] ?? null])));

writeFileSync(OUT, JSON.stringify(posts, null, 2) + "\n");
console.log(`blog feed: ${posts.length} post(s) from Vacademy`);
