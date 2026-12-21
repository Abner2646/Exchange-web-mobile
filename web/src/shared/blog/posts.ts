// Blog posts do not live in this repo. The external blog-engine publishes every
// article that passes its review to a public feed, and this site reads it from
// there. Next.js caches the response and refreshes it every BLOG_REVALIDATE
// seconds, so a new article shows up on its own, with no pull request or deploy.

export const BLOG_LANG = 'en';
export const SITE_URL = 'https://bitflow.community';
export const FEED_URL =
  process.env.BLOG_FEED_URL ??
  'https://raw.githubusercontent.com/Abner2646/blog-feed/main/bitflow/feed.json';
/** Seconds between feed refreshes. */
export const BLOG_REVALIDATE = 300;

export interface BlogSource {
  title: string;
  url: string;
}

export interface BlogAuthor {
  type: 'Organization' | 'Person';
  name: string;
  url?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** Publication date, YYYY-MM-DD. */
  date: string;
  /** Last update, YYYY-MM-DD. Falls back to `date`. */
  updated: string;
  author: BlogAuthor;
  sources: BlogSource[];
  translationKey: string;
  image?: string;
  body: string;
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Turns one feed entry into a post. Returns null when something essential is missing. */
export function toPost(raw: unknown): BlogPost | null {
  const r = raw as Record<string, unknown> | null;
  if (!r || r.lang !== BLOG_LANG) return null;
  const text = (key: string) => (typeof r[key] === 'string' ? (r[key] as string) : '');
  const author = r.author as BlogAuthor | undefined;
  const date = text('date').slice(0, 10);
  if (!text('slug') || !text('title') || !text('body') || !text('translationKey')) return null;
  if (!ISO_DATE.test(date) || !author?.name || !author?.type) return null;
  const updated = text('updated').slice(0, 10);
  return {
    slug: text('slug'),
    title: text('title'),
    description: text('description'),
    date,
    updated: ISO_DATE.test(updated) ? updated : date,
    author,
    sources: Array.isArray(r.sources) ? (r.sources as BlogSource[]) : [],
    translationKey: text('translationKey'),
    image: text('image') || undefined,
    body: text('body'),
  };
}

/** Every valid post in a feed, newest first. */
export function postsFromFeed(feed: unknown): BlogPost[] {
  const list = (feed as { posts?: unknown[] } | null)?.posts;
  if (!Array.isArray(list)) return [];
  return list
    .map(toPost)
    .filter((p): p is BlogPost => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

// If the feed is unreachable the blog behaves as if it had no articles; pages
// already generated keep being served from the Next.js cache.
export async function getAllPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: BLOG_REVALIDATE } });
    if (!res.ok) return [];
    return postsFromFeed(await res.json());
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  return (await getAllPosts()).find((p) => p.slug === slug);
}

export function postPath(slug: string): string {
  return `/blog/${slug}`;
}

/** "December 8, 2026" — formatted in UTC so the day never shifts. */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export function blogPostingJsonLd(post: BlogPost) {
  const url = `${SITE_URL}${postPath(post.slug)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    inLanguage: BLOG_LANG,
    datePublished: post.date,
    dateModified: post.updated,
    image: `${SITE_URL}${post.image ?? '/images/Logo1.png'}`,
    author: { '@type': post.author.type, name: post.author.name, url: post.author.url ?? SITE_URL },
    publisher: { '@type': 'Organization', name: 'BitFlow', url: SITE_URL },
    citation: post.sources.map((s) => ({ '@type': 'CreativeWork', name: s.title, url: s.url })),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
