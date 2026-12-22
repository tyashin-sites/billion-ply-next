// Issue 100: blog guides listed in /llms.txt and /llms-full.txt.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { extractFaqs, guideFullLines, guideLines, htmlToText, toGuides, getBlogGuides, wholeSentences, SUMMARY_OVERRIDES } from '../src/lib/blog-guides.ts';

const SITE = 'https://www.billionply.com';
const rows = [
  {
    slug: 'plywood-thickness-guide',
    title: 'Which Plywood Thickness Should You Use? A Simple Guide',
    excerpt: 'Use 16 or 18 mm for the body of most furniture.',
    content:
      '<h2>Short answer</h2><p>Use 18 mm.</p>' +
      '<h2>FAQ</h2><h3>Is 18&nbsp;mm enough for a wardrobe?</h3><p>Yes, for the <a href="/products/commercial-plywood">body</a>.</p><p>Use 6 mm for the back.</p>' +
      '<h3>What about shelves?</h3><ul><li>18 mm</li><li>25 mm for long spans</li></ul>' +
      '<h2>Next steps</h2><h3>Not a question</h3><p>Not an answer.</p>',
  },
  { slug: 'old-post', title: 'Old &amp; plain post', excerpt: '', content: '<p>No FAQ here.</p>' },
  { title: 'No slug' },
  null,
];

test('htmlToText strips tags and decodes entities', () => {
  assert.equal(htmlToText('<p>Teak &amp; oak,&nbsp;<strong>10 ft</strong> .</p>'), 'Teak & oak, 10 ft.');
});

test('extractFaqs reads only the FAQ section, question by question', () => {
  const faqs = extractFaqs(rows[0].content);
  assert.deepEqual(faqs, [
    { q: 'Is 18 mm enough for a wardrobe?', a: 'Yes, for the body. Use 6 mm for the back.' },
    { q: 'What about shelves?', a: '18 mm 25 mm for long spans' },
  ]);
  assert.deepEqual(extractFaqs('<h2>Frequently asked questions</h2><h3>Q?</h3><p>A.</p>'), [{ q: 'Q?', a: 'A.' }]);
  assert.deepEqual(extractFaqs('<h2>Intro</h2><h3>Q?</h3><p>A.</p>'), []);
});

test('toGuides drops rows without slug or title and survives bad input', () => {
  const g = toGuides(rows);
  assert.deepEqual(g.map((x) => x.slug), ['plywood-thickness-guide', 'old-post']);
  assert.equal(g[1].title, 'Old & plain post');
  assert.deepEqual(toGuides(undefined), []);
  assert.deepEqual(toGuides({}), []);
});

test('llms.txt lines: one link per post on the canonical domain; nothing when there are no posts', () => {
  const lines = guideLines(toGuides(rows), SITE);
  assert.equal(lines[0], '## Guides');
  assert.equal(
    lines[1],
    '- [Which Plywood Thickness Should You Use? A Simple Guide](https://www.billionply.com/blog/plywood-thickness-guide): Use 16 or 18 mm for the body of most furniture.',
  );
  assert.equal(lines[2], '- [Old & plain post](https://www.billionply.com/blog/old-post)');
  assert.deepEqual(guideLines([], SITE), []);
});

test('llms-full.txt lines: page link, short answer, FAQ', () => {
  const text = guideFullLines(toGuides(rows), SITE).join('\n');
  assert.match(text, /## Guide: Which Plywood Thickness Should You Use\? A Simple Guide\n\nPage: https:\/\/www\.billionply\.com\/blog\/plywood-thickness-guide\n\nUse 16 or 18 mm/);
  assert.match(text, /\*\*Is 18 mm enough for a wardrobe\?\*\*\nYes, for the body\./);
  assert.doesNotMatch(text, /Not a question/);
  assert.deepEqual(guideFullLines([], SITE), []);
});

test('getBlogGuides fails closed: no key, API error, network error', async () => {
  const realFetch = globalThis.fetch;
  const realKey = process.env.TYASHIN_API_KEY;
  try {
    delete process.env.TYASHIN_API_KEY;
    globalThis.fetch = () => { throw new Error('must not fetch without a key'); };
    assert.deepEqual(await getBlogGuides(), []);
    process.env.TYASHIN_API_KEY = 'test-key';
    globalThis.fetch = async () => new Response('{}', { status: 500 });
    assert.deepEqual(await getBlogGuides(), []);
    globalThis.fetch = async () => { throw new Error('down'); };
    assert.deepEqual(await getBlogGuides(), []);
    let seen;
    globalThis.fetch = async (url, init) => {
      seen = { url: String(url), key: init.headers['X-API-Key'] };
      return Response.json({ success: true, data: rows });
    };
    assert.equal((await getBlogGuides()).length, 2);
    assert.match(seen.url, /^https:\/\/website-api\.tyashin\.com\/api\/v1\/public\/blog\/posts\?page=1&limit=50$/);
    assert.equal(seen.key, 'test-key');
  } finally {
    globalThis.fetch = realFetch;
    if (realKey === undefined) delete process.env.TYASHIN_API_KEY; else process.env.TYASHIN_API_KEY = realKey;
  }
});

test('both llms routes read the blog and revalidate instead of being build-frozen', () => {
  for (const f of ['src/app/llms.txt/route.ts', 'src/app/llms-full.txt/route.ts']) {
    const src = readFileSync(f, 'utf8');
    assert.match(src, /await getBlogGuides\(\)/, f);
    assert.match(src, /export const revalidate = 300/, f);
    assert.doesNotMatch(src, /dynamic = 'force-static'/, f);
  }
});

test('summaries are never cut off mid-sentence', () => {
  assert.equal(wholeSentences('One full sentence. Then it has become the go-to'), 'One full sentence.');
  assert.equal(wholeSentences('Is it waterproof? Whether you’re working on furniture, wall'), 'Is it waterproof?');
  assert.equal(wholeSentences('Use 18 mm. Both are real wood.'), 'Use 18 mm. Both are real wood.');
  assert.equal(wholeSentences('Sizes up to 2.4 m are'), '');
  assert.equal(wholeSentences('no full sentence here'), '');
  assert.equal(wholeSentences('He said “yes.”'), 'He said “yes.”');
  const [g] = toGuides([{ slug: 'x', title: 'X', excerpt: '<p>Done. Cut off mid</p>' }]);
  assert.equal(g.excerpt, 'Done.');
});

test('the two older posts use the approved full-sentence summaries', () => {
  const slugs = Object.keys(SUMMARY_OVERRIDES);
  assert.deepEqual(slugs, [
    'top-benefits-of-using-high-quality-plywood-for-interior-design',
    'how-to-choose-the-right-plywood-for-your-interior-projects',
  ]);
  const g = toGuides(slugs.map((slug) => ({ slug, title: 'T', excerpt: 'Selecting the right plywood is crucial. Whether you’re working on furniture, wall' })));
  for (const x of g) {
    assert.equal(x.excerpt, SUMMARY_OVERRIDES[x.slug]);
    assert.match(x.excerpt, /\.$/);
    assert.doesNotMatch(x.excerpt, /15,000/);
  }
  assert.match(guideLines(g, SITE).join('\n'), /with tips on choosing the right grade\.\n/);
});
