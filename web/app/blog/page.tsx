import type { Metadata } from 'next';
import Link from 'next/link';
import { ContentPage, contentStyles as s } from '../_content/ContentPage';
import { breadcrumbJsonLd, formatDate, getAllPosts, postPath } from '@/shared/blog/posts';
import styles from './blog.module.css';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Engineering notes from the team building BitFlow.',
  alternates: { canonical: '/blog' },
};

// Rebuilt in the background every 5 minutes from the public feed.
export const revalidate = 300;

export default async function BlogIndexPage() {
  const posts = await getAllPosts();

  return (
    <ContentPage title="Blog" lead="Engineering notes from the team building BitFlow.">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: 'Home', path: '/' },
              { name: 'Blog', path: '/blog' },
            ]),
          ),
        }}
      />
      {posts.length === 0 ? (
        <div className={s.empty}>
          <p className={s.emptyText}>No articles yet. Check back soon.</p>
        </div>
      ) : (
        <ul className={styles.list} lang="en">
          {posts.map((post) => (
            <li key={post.slug} className={styles.item}>
              <article>
                <p className={styles.itemMeta}>
                  Last updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                </p>
                <h2 className={styles.itemTitle}>
                  <Link href={postPath(post.slug)}>{post.title}</Link>
                </h2>
                <p className={styles.itemBody}>{post.description}</p>
              </article>
            </li>
          ))}
        </ul>
      )}
    </ContentPage>
  );
}
