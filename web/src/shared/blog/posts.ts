// Blog posts are MDX files under web/content/blog/<lang>/, one per article.
// They arrive through pull requests opened by the external blog-engine repo,
// which validates the frontmatter before proposing them. Read at build time
// only: the blog pages are statically generated.
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const BLOG_LANG = 'en';
export const SITE_URL = 'https://bitflow.community';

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

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'blog');

function isoDate(value: unknown, file: string, field: string): string {
  const iso = value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) {
    throw new Error(`${file}: "${field}" must be a YYYY-MM-DD date`);
  }
  return iso;
}

function required(data: Record<string, unknown>, field: string, file: string): string {
  const value = data[field];
  if (typeof value !== 'string' || !value.trim()) {
    throw new Error(`${file}: missing "${field}" in frontmatter`);
  }
  return value;
}

export function parsePost(raw: string, file: string): BlogPost {
  const { data, content } = matter(raw);
  const author = data.author as BlogAuthor | undefined;
  if (!author?.name || !author?.type) {
    throw new Error(`${file}: missing "author" (type and name) in frontmatter`);
  }
  const date = isoDate(data.date, file, 'date');
  return {
    slug: required(data, 'slug', file),
    title: required(data, 'title', file),
    description: required(data, 'description', file),
    date,
    updated: data.updated ? isoDate(data.updated, file, 'updated') : date,
    author,
    sources: Array.isArray(data.sources) ? (data.sources as BlogSource[]) : [],
    translationKey: required(data, 'translationKey', file),
    image: typeof data.image === 'string' ? data.image : undefined,
    body: content,
  };
}

/** All posts, newest first. `root` is only overridden by tests. */
export function getAllPosts(root: string = CONTENT_ROOT): BlogPost[] {
  const dir = path.join(root, BLOG_LANG);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => {
      const label = `content/blog/${BLOG_LANG}/${f}`;
      const post = parsePost(fs.readFileSync(path.join(dir, f), 'utf8'), label);
      if (post.slug !== f.replace(/\.mdx$/, '')) {
        throw new Error(`${label}: slug "${post.slug}" does not match the file name`);
      }
      return post;
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
}

export function getPost(slug: string, root: string = CONTENT_ROOT): BlogPost | undefined {
  return getAllPosts(root).find((p) => p.slug === slug);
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
