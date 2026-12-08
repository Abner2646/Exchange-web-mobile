import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { blogPostingJsonLd, formatDate, getAllPosts, getPost, parsePost, postPath } from './posts';

const ROOT = path.join(__dirname, '__fixtures__');

describe('blog posts', () => {
  it('lists posts newest first', () => {
    expect(getAllPosts(ROOT).map((p) => p.slug)).toEqual(['newer-post', 'older-post']);
  });

  it('returns an empty list when the content folder does not exist', () => {
    expect(getAllPosts(path.join(ROOT, 'missing'))).toEqual([]);
  });

  it('normalizes dates and falls back to date when updated is missing', () => {
    expect(getPost('older-post', ROOT)).toMatchObject({ date: '2026-01-10', updated: '2026-02-01' });
    expect(getPost('newer-post', ROOT)?.updated).toBe('2026-03-05');
  });

  it('rejects a post without required frontmatter', () => {
    expect(() => parsePost('---\ntitle: x\n---\nbody', 'x.mdx')).toThrow(/author/);
  });

  it('formats dates without shifting the day', () => {
    expect(formatDate('2026-12-08')).toBe('December 8, 2026');
  });

  it('builds BlogPosting structured data with author, both dates and canonical URL', () => {
    const post = getPost('older-post', ROOT)!;
    const ld = blogPostingJsonLd(post);
    expect(ld['@type']).toBe('BlogPosting');
    expect(ld.author).toMatchObject({ '@type': 'Organization', name: 'BitFlow' });
    expect(ld.datePublished).toBe('2026-01-10');
    expect(ld.dateModified).toBe('2026-02-01');
    expect(ld.url).toBe(`https://bitflow.community${postPath('older-post')}`);
    expect(ld.citation).toHaveLength(1);
  });
});
