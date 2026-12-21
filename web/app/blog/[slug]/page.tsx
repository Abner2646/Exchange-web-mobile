import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import type { ComponentPropsWithoutRef } from 'react';
import {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  formatDate,
  getAllPosts,
  getPost,
  postPath,
} from '@/shared/blog/posts';
import content from '../../_content/content.module.css';
import styles from '../blog.module.css';

// Articles known at build time are prerendered. A new one is generated the
// first time it is requested and then cached; all refresh every 5 minutes.
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getAllPosts()).map((post) => ({ slug: post.slug }));
}

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  const path = postPath(post.slug);
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: path,
      siteName: 'BitFlow',
      locale: 'en_US',
      publishedTime: post.date,
      modifiedTime: post.updated,
      authors: [post.author.name],
      ...(post.image ? { images: [post.image] } : {}),
    },
    twitter: { card: 'summary', title: post.title, description: post.description },
  };
}

// Internal links use the client router; external ones open in a new tab.
function Anchor({ href = '', children, ...rest }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('/') || href.startsWith('#')) return <Link href={href}>{children}</Link>;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

const components = {
  a: Anchor,
  table: (props: ComponentPropsWithoutRef<'table'>) => (
    <div className={styles.tableWrap}>
      <table {...props} />
    </div>
  ),
};

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <main className={content.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd(post)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
              { name: post.title, path: postPath(post.slug) },
            ]),
          ),
        }}
      />
      <article lang="en">
        <Link href="/blog" className={styles.back}>
          ← All articles
        </Link>
        <h1 className={content.title}>{post.title}</h1>
        <p className={styles.meta}>
          <span>By {post.author.name}</span>
          <span>
            Published <time dateTime={post.date}>{formatDate(post.date)}</time>
          </span>
          <span className={styles.metaUpdated}>
            Last updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
          </span>
        </p>

        <div className={styles.prose}>
          <MDXRemote
            source={post.body}
            components={components}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </div>

        {post.sources.length > 0 && (
          <section className={styles.sources} aria-labelledby="sources-heading">
            <h2 id="sources-heading" className={styles.sourcesTitle}>
              Sources
            </h2>
            <ul className={styles.sourcesList}>
              {post.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener noreferrer">
                    {source.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
