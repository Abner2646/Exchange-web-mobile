import type { MetadataRoute } from 'next';
import { getAllPosts, postPath } from '@/shared/blog/posts';

const BASE = 'https://bitflow.community';

// Refreshed every 5 minutes so new articles from the feed are listed.
export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Only public, indexable routes. The authenticated app (wallet/swap/trading/
  // admin/…) is deliberately excluded. Add public content pages (fees/FAQ/per-asset)
  // here as they are built in later slices.
  const posts = await getAllPosts();
  return [
    { url: `${BASE}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    // The blog index joins the sitemap once it has at least one article.
    ...(posts.length
      ? [{ url: `${BASE}/blog`, lastModified: new Date(`${posts.map((p) => p.updated).sort().at(-1)}T00:00:00Z`) }]
      : []),
    ...posts.map((post) => ({
      url: `${BASE}${postPath(post.slug)}`,
      lastModified: new Date(`${post.updated}T00:00:00Z`),
    })),
  ];
}
