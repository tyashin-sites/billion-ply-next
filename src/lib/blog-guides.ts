/**
 * Blog posts for /llms.txt and /llms-full.txt.
 *
 * Posts are platform-owned (the platform serves /blog and the blog part of
 * /sitemap.xml), so they are read from the Tyashin public blog API at request
 * time and the two llms files follow the blog with no rebuild: a post
 * published in Tyashin admin shows up within the routes' revalidate window.
 *
 * The fetch goes to the API's own host, never this site's hostname (a
 * dispatched Worker fetching itself 500s). The key is the server-only
 * TYASHIN_API_KEY. Fails closed: no key or an API error means no "Guides"
 * section, never a broken file.
 *
 * No `@/` imports here, so tests/blog-guides.test.mjs can load this file.
 */
export interface BlogGuide {
  slug: string;
  title: string;
  excerpt: string;
  faqs: { q: string; a: string }[];
}

const DEFAULT_API_ORIGIN = 'https://website-api.tyashin.com';
const FETCH_TIMEOUT_MS = 10_000;
export const BLOG_GUIDES_REVALIDATE = 300;

const ENTITIES: Record<string, string> = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&apos;': "'", '&nbsp;': ' ',
  '&rsquo;': '’', '&lsquo;': '‘', '&rdquo;': '”', '&ldquo;': '“', '&ndash;': '–', '&mdash;': '—', '&hellip;': '…',
};

/** HTML fragment → one line of plain text. */
export function htmlToText(html: string): string {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&[a-z]+;|&#39;/gi, (m) => ENTITIES[m.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:!?])/g, '$1')
    .trim();
}

/**
 * The visible FAQ of a post: an h2 "FAQ" / "FAQs" / "Frequently asked
 * questions", then one h3 per question with its answer below. This is the same
 * shape the platform turns into FAQPage markup, so the text here matches it.
 */
export function extractFaqs(html: string): { q: string; a: string }[] {
  const h2 = /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi;
  let m: RegExpExecArray | null;
  while ((m = h2.exec(html))) {
    if (!/^(faqs?|frequently asked questions)$/i.test(htmlToText(m[1]))) continue;
    const rest = html.slice(h2.lastIndex);
    const end = rest.search(/<h2\b/i);
    const section = end === -1 ? rest : rest.slice(0, end);
    const parts = section.split(/<h3\b[^>]*>/i).slice(1);
    return parts
      .map((p) => {
        const close = p.search(/<\/h3>/i);
        if (close === -1) return { q: '', a: '' };
        return { q: htmlToText(p.slice(0, close)), a: htmlToText(p.slice(close + 5)) };
      })
      .filter((f) => f.q && f.a);
  }
  return [];
}

/**
 * Summaries for posts whose stored excerpt is an auto-cut of the body (the two
 * posts carried over from the old WordPress site). Wording approved on issue
 * 100. A post not listed here uses its own excerpt.
 */
export const SUMMARY_OVERRIDES: Record<string, string> = {
  'top-benefits-of-using-high-quality-plywood-for-interior-design':
    'Why high-quality plywood suits interiors: durability, moisture and pest resistance, design freedom and value, with tips on choosing the right grade.',
  'how-to-choose-the-right-plywood-for-your-interior-projects':
    'How to choose plywood for interiors: the main types, from decorative veneer to marine plywood, and what to check, including certification, thickness and moisture resistance.',
};

/**
 * Never show a summary cut off mid-sentence. An excerpt that does not end in
 * sentence punctuation is trimmed back to its last full sentence; with no full
 * sentence it is dropped, so the line shows the title and link only.
 */
export function wholeSentences(text: string): string {
  const t = text.trim();
  if (!t || /[.!?…]["'”’)\]]*$/.test(t)) return t;
  const m = t.match(/^[\s\S]*[.!?]["'”’)\]]*(?=\s)/);
  return m ? m[0].trim() : '';
}

interface ApiPost { slug?: unknown; title?: unknown; excerpt?: unknown; content?: unknown }

/** API rows → guides. Rows without a slug or title are dropped. */
export function toGuides(rows: unknown): BlogGuide[] {
  if (!Array.isArray(rows)) return [];
  return (rows as ApiPost[])
    .filter((p) => p && typeof p.slug === 'string' && p.slug && typeof p.title === 'string' && p.title)
    .map((p) => ({
      slug: p.slug as string,
      title: htmlToText(p.title as string),
      excerpt:
        SUMMARY_OVERRIDES[p.slug as string] ??
        (typeof p.excerpt === 'string' ? wholeSentences(htmlToText(p.excerpt)) : ''),
      faqs: typeof p.content === 'string' ? extractFaqs(p.content) : [],
    }));
}

/** Every published post, newest first (the API's order). Never throws. */
export async function getBlogGuides(): Promise<BlogGuide[]> {
  const key = process.env.TYASHIN_API_KEY || '';
  if (!key) return [];
  const origin = (process.env.TYASHIN_API_URL || DEFAULT_API_ORIGIN).replace(/\/+$/, '');
  try {
    const res = await fetch(`${origin}/api/v1/public/blog/posts?page=1&limit=50`, {
      headers: { 'X-API-Key': key, Accept: 'application/json' },
      next: { revalidate: BLOG_GUIDES_REVALIDATE },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    } as RequestInit);
    if (!res.ok) return [];
    const json = (await res.json()) as { data?: unknown };
    return toGuides(json.data);
  } catch {
    return [];
  }
}

/** "## Guides" for /llms.txt: one line per post. Empty when there are no posts. */
export function guideLines(guides: BlogGuide[], siteUrl: string): string[] {
  if (!guides.length) return [];
  return [
    '## Guides',
    ...guides.map((g) => `- [${g.title}](${siteUrl}/blog/${g.slug})${g.excerpt ? `: ${g.excerpt}` : ''}`),
    '',
  ];
}

/** One section per post for /llms-full.txt: title, link, short answer, FAQ. */
export function guideFullLines(guides: BlogGuide[], siteUrl: string): string[] {
  const out: string[] = [];
  for (const g of guides) {
    out.push(`## Guide: ${g.title}`, '', `Page: ${siteUrl}/blog/${g.slug}`, '');
    if (g.excerpt) out.push(g.excerpt, '');
    for (const f of g.faqs) out.push(`**${f.q}**`, f.a, '');
  }
  return out;
}
