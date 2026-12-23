import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogShell, postMetadata } from "@/components/BlogShell";
import { FEED_POSTS } from "@/content/posts";
import { withHeadingIds } from "@/content/feedPosts";
import { ViewCounter } from "@/components/ViewCounter";

// Where a reader is counted: next to the feed, on the same Vacademy server (none without a feed).
const VIEW_URL = (process.env.VACADEMY_BLOG_FEED_URL || "").trim().replace(/\/feed\/[^/]+\/?$/, "/post/view");

/**
 * Posts written in Vacademy (CustomInsti -> Blog engine -> Telleo), downloaded before the build by
 * scripts/fetch-blog-feed.mjs. Hand-written posts keep their own folders under src/app/blog/ and
 * always win over a feed post with the same slug.
 */

// Only the pages listed here exist (a static export cannot make pages on demand).
export const dynamicParams = false;

// With no Vacademy post at all a static export refuses to build this page, which would also stop
// the rebuild that removes the last unpublished post. So an empty feed gets one placeholder page,
// which renders the site's 404 (noindex) and is never listed or in the sitemap.
const EMPTY = "_no-posts";

export function generateStaticParams() {
  return FEED_POSTS.length ? FEED_POSTS.map((p) => ({ slug: p.slug })) : [{ slug: EMPTY }];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return FEED_POSTS.some((p) => p.slug === slug) ? postMetadata(slug) : {};
}

export default async function FeedPostPage({ params }: Props) {
  const { slug } = await params;
  const post = FEED_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();
  const { html, toc } = withHeadingIds(post.html);
  return (
    <BlogShell slug={post.slug} takeaways={[]} toc={toc}>
      {post.cover && (
        // eslint-disable-next-line @next/next/no-img-element -- static export: images are not optimised
        <img src={post.cover} alt="" className="not-prose mb-10 w-full rounded-2xl border border-line" loading="eager" />
      )}
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {VIEW_URL.endsWith("/post/view") && <ViewCounter postId={post.id} url={VIEW_URL} />}
    </BlogShell>
  );
}
