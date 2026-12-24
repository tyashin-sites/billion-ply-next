// Issue 100, 24 Dec 2026: /blog and /blog/<slug> are drawn by this site, in
// its own design. Posts, RSS, sitemap and the sign-up list stay in Tyashin.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { cardSummary, cleanPostHtml, formatPostDate, getPost, listPosts, ownImage, pageNumber, toCard, toPost } from '../src/lib/blog.ts';

const HOSTS = ['www.billionply.com', 'billionply.com', 'varun-website-mwnwnuc6.sites.tyashin.com'];
const read = (f) => readFileSync(f, 'utf8');

test('own images lose their host, so they work on the preview and on the live domain', () => {
  assert.equal(ownImage('https://varun-website-mwnwnuc6.sites.tyashin.com/images/products/block-board.jpg', HOSTS), '/images/products/block-board.jpg');
  assert.equal(ownImage('https://www.billionply.com/images/a.jpg?v=2', HOSTS), '/images/a.jpg?v=2');
  assert.equal(ownImage('/images/a.jpg', HOSTS), '/images/a.jpg');
  assert.equal(ownImage('https://cdn.example.com/a.jpg', HOSTS), 'https://cdn.example.com/a.jpg');
  assert.equal(ownImage('javascript:alert(1)', HOSTS), '');
  assert.equal(ownImage('', HOSTS), '');
});

test('a card needs a slug and a title; its summary never stops mid-sentence', () => {
  assert.equal(toCard({ title: 'No slug' }, HOSTS), null);
  assert.equal(toCard(null, HOSTS), null);
  const c = toCard({ slug: 'a-post', title: 'Teak &amp; oak', excerpt: 'First sentence. Second one is cut off mid', authorName: 'Billionply Team', publishedAt: '2026-12-21T12:15:05.193Z' }, HOSTS);
  assert.deepEqual(c, { slug: 'a-post', title: 'Teak & oak', summary: 'First sentence.', image: undefined, author: 'Billionply Team', publishedAt: '2026-12-21T12:15:05.193Z' });
  assert.match(cardSummary('how-to-choose-the-right-plywood-for-your-interior-projects', 'cut off mid'), /^How to choose plywood/);
});

test('post body: scripts, handlers and forms are removed, the words stay', () => {
  const html = cleanPostHtml(
    '<p onclick="x()">Use <a href="https://www.billionply.com/products/block-board">block board</a>.</p>' +
      '<script>alert(1)</script><iframe src="https://x.example"></iframe><form action="/x"><input></form>' +
      '<a href="javascript:alert(1)">bad</a><img src="https://varun-website-mwnwnuc6.sites.tyashin.com/images/a.jpg" onerror="x()">' +
      '<h2>FAQ</h2><h3>Is it strong?</h3><p>Yes.</p>',
    HOSTS
  );
  assert.doesNotMatch(html, /<script|<iframe|<form|onclick|onerror|javascript:/i);
  assert.match(html, /<a href="\/products\/block-board">block board<\/a>/);
  assert.match(html, /<img src="\/images\/a\.jpg">/);
  assert.match(html, /<h3>Is it strong\?<\/h3><p>Yes\.<\/p>/);
});

test('a post carries its FAQ for the FAQ markup, and its SEO title', () => {
  const p = toPost(
    { slug: 'a-post', title: 'A post', content: '<p>Body.</p><h2>FAQ</h2><h3>Q one?</h3><p>A one.</p>', seo: { metaTitle: 'A post | Billionply', metaDescription: 'About a post.' }, publishedAt: '2026-12-21T12:15:05.193Z', updatedAt: '2026-12-22T00:00:00.000Z' },
    HOSTS
  );
  assert.deepEqual(p.faqs, [{ q: 'Q one?', a: 'A one.' }]);
  assert.equal(p.metaTitle, 'A post | Billionply');
  assert.equal(p.updatedAt, '2026-12-22T00:00:00.000Z');
  assert.equal(toPost({ slug: 'empty', title: 'Empty' }, HOSTS), null);
});

test('dates and page numbers', () => {
  assert.equal(formatPostDate('2026-12-21T12:15:05.193Z'), '21 December 2026');
  assert.equal(formatPostDate('not a date'), '');
  assert.equal(pageNumber(undefined), 1);
  assert.equal(pageNumber('3'), 3);
  assert.equal(pageNumber(['2', '9']), 2);
  assert.equal(pageNumber('-4'), 1);
  assert.equal(pageNumber('abc'), 1);
});

test('no API key: no posts and no error (the routes then answer 404)', async () => {
  const saved = process.env.TYASHIN_API_KEY;
  delete process.env.TYASHIN_API_KEY;
  try {
    assert.deepEqual(await listPosts(1, HOSTS), { posts: [], total: 0, page: 1, totalPages: 0 });
    assert.equal(await getPost('a-post', HOSTS), null);
    assert.equal(await getPost('../secrets', HOSTS), null);
  } finally {
    if (saved !== undefined) process.env.TYASHIN_API_KEY = saved;
  }
});

test('the API key stays on the server: no client file imports the blog library', () => {
  for (const f of ['src/components/custom/BlogSubscribe.tsx']) {
    assert.match(read(f), /^'use client'/);
    assert.doesNotMatch(read(f), /lib\/blog|TYASHIN_API_KEY/);
  }
  assert.doesNotMatch(read('src/lib/blog.ts'), /NEXT_PUBLIC/);
});

test('both blog routes render on every request and answer a real 404', () => {
  for (const f of ['src/app/blog/page.tsx', 'src/app/blog/[slug]/page.tsx']) {
    const s = read(f);
    assert.match(s, /export const dynamic = 'force-dynamic'/);
    assert.match(s, /notFound\(\)/);
    assert.match(s, /application\/rss\+xml/, 'RSS link stays in the head');
    assert.equal((s.match(/<h1/g) || []).length, 1, `${f}: one h1`);
  }
  // A loading placeholder above these routes would send "200" before the
  // 404 is known, so the app has none.
  assert.equal(existsSync('src/app/loading.tsx'), false);
  assert.equal(existsSync('src/app/blog/loading.tsx'), false);
});

test('sign-up: same address, source names, honeypot and consent wording as before', () => {
  const data = read('src/data/blog.ts');
  assert.match(data, /action: '\/_tyashin\/blog\/subscribe'/);
  assert.match(data, /By subscribing you consent to receive emails from \$\{siteConfig\.name\} \(\$\{siteConfig\.domain\}\)\. You can withdraw your consent at any time with the unsubscribe link in every email\./);
  const form = read('src/components/custom/BlogSubscribe.tsx');
  assert.match(form, /method="post" action=\{SUBSCRIBE\.action\}/);
  assert.match(form, /name="website"/);
  assert.match(form, /name="source"/);
  assert.match(form, /SUBSCRIBE\.consent/);
  assert.match(read('src/app/blog/page.tsx'), /source="blog-index"/);
  assert.match(read('src/app/blog/[slug]/page.tsx'), /source="blog-end"/);
});

test('post page: article and FAQ markup in the page graph', () => {
  const s = read('src/app/blog/[slug]/page.tsx');
  assert.match(s, /'@type': 'BlogPosting'/);
  assert.match(s, /faqLd\(post\.faqs\)/);
  assert.match(s, /breadcrumbLd\(crumbs\)/);
});

test('layout fixes: hero on the container edge, hyphenated words kept whole', () => {
  const css = read('src/app/globals.css');
  assert.match(css, /--hh-edge: max\(2\.5rem, calc\(\(100% - 80rem\) \/ 2 \+ 2\.5rem\)\)/);
  assert.doesNotMatch(css, /left: 5vw/);
  assert.match(read('src/components/kit/Hero.tsx'), /keepHyphenated\(headline\)/);
});
