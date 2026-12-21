import { describe, expect, it } from 'vitest';
import { blogPostingJsonLd, formatDate, postPath, postsFromFeed, toPost } from './posts';

const author = { type: 'Organization', name: 'BitFlow' };
const feed = {
  site: 'bitflow',
  version: 1,
  posts: [
    { lang: 'en', slug: 'older-post', title: 'Older post', description: 'Fixture.', date: '2026-01-10', updated: '2026-02-01', author, sources: [{ title: 'Example', url: 'https://example.com/' }], translationKey: 'older', body: 'Intro.\n\n## Section\n\nText.\n' },
    { lang: 'en', slug: 'newer-post', title: 'Newer post', description: 'No updated date.', date: '2026-03-05', author, translationKey: 'newer', body: 'Body.\n' },
    { lang: 'en', slug: 'broken', title: 'No body or author', date: '2026-01-01', translationKey: 'x' },
    { lang: 'es', slug: 'otro', title: 'Otro idioma', date: '2026-01-01', author, translationKey: 'y', body: 'Texto.' },
  ],
};

describe('blog posts from the feed', () => {
  const posts = postsFromFeed(feed);

  it('keeps valid English posts, newest first', () => {
    expect(posts.map((p) => p.slug)).toEqual(['newer-post', 'older-post']);
  });

  it('falls back to date when updated is missing', () => {
    expect(posts[0].updated).toBe('2026-03-05');
    expect(posts[1]).toMatchObject({ date: '2026-01-10', updated: '2026-02-01' });
  });

  it('treats a missing or malformed feed as an empty blog', () => {
    expect(postsFromFeed(null)).toEqual([]);
    expect(postsFromFeed({ posts: 'nope' })).toEqual([]);
    expect(toPost({ lang: 'en' })).toBeNull();
  });

  it('formats dates without shifting the day', () => {
    expect(formatDate('2026-12-08')).toBe('December 8, 2026');
  });

  it('builds BlogPosting structured data with author, both dates and canonical URL', () => {
    const ld = blogPostingJsonLd(posts[1]);
    expect(ld['@type']).toBe('BlogPosting');
    expect(ld.author).toMatchObject({ '@type': 'Organization', name: 'BitFlow' });
    expect(ld.datePublished).toBe('2026-01-10');
    expect(ld.dateModified).toBe('2026-02-01');
    expect(ld.url).toBe(`https://bitflow.community${postPath('older-post')}`);
    expect(ld.citation).toHaveLength(1);
  });
});
