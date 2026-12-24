/**
 * The site's own /blog and /blog/<slug> (issue 100: the blog is drawn in this
 * site's design, not by Tyashin's shared blog page).
 *
 * Posts stay managed in Tyashin: they are read from the public blog API at
 * request time, on the API's own host (a dispatched Worker fetching its own
 * hostname 500s). The key is the server-only TYASHIN_API_KEY, so this file is
 * imported by Server Components only. Never throws: no key or an API error
 * means "no blog", and the routes answer 404 instead of a broken page.
 *
 * Still served by the platform, unchanged: /blog/rss.xml, the blog part of
 * /sitemap.xml, and the sign-up endpoint /_tyashin/blog/subscribe.
 *
 * No `@/` imports here, so tests/blog.test.mjs can load this file.
 */
import { extractFaqs, htmlToText, wholeSentences, SUMMARY_OVERRIDES } from './blog-guides.ts';

const DEFAULT_API_ORIGIN = 'https://website-api.tyashin.com';
const FETCH_TIMEOUT_MS = 10_000;
export const BLOG_PAGE_SIZE = 12;

export interface BlogCard {
  slug: string;
  title: string;
  summary: string;
  image?: string;
  author?: string;
  publishedAt: string;
}

export interface BlogPost extends BlogCard {
  updatedAt?: string;
  /** Platform-authored HTML, written in Tyashin admin. */
  html: string;
  faqs: { q: string; a: string }[];
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: string;
}

export interface BlogList {
  posts: BlogCard[];
  total: number;
  page: number;
  totalPages: number;
}

interface ApiPost {
  slug?: unknown;
  title?: unknown;
  excerpt?: unknown;
  content?: unknown;
  featuredImage?: unknown;
  authorName?: unknown;
  publishedAt?: unknown;
  updatedAt?: unknown;
  seo?: { metaTitle?: unknown; metaDescription?: unknown; ogImage?: unknown } | null;
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : '');

/**
 * Cover images were saved with the preview host in front
 * (https://<slug>.sites.tyashin.com/images/…). They are this site's own files,
 * so they are served from whichever host the visitor is on: the preview now,
 * the client's domain after go-live, with no edit to the posts.
 */
export function ownImage(url: string, ownHosts: string[]): string {
  if (!url) return '';
  if (url.startsWith('/')) return url;
  try {
    const u = new URL(url);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    if (ownHosts.includes(u.hostname.toLowerCase())) return `${u.pathname}${u.search}`;
    return u.toString();
  } catch {
    return '';
  }
}

/** A summary that never stops mid-sentence (same rule as the llms files). */
export function cardSummary(slug: string, excerpt: string): string {
  return SUMMARY_OVERRIDES[slug] ?? wholeSentences(htmlToText(excerpt));
}

export function toCard(p: ApiPost, ownHosts: string[]): BlogCard | null {
  const slug = str(p?.slug);
  const title = htmlToText(str(p?.title));
  const publishedAt = str(p?.publishedAt);
  if (!slug || !title) return null;
  return {
    slug,
    title,
    summary: cardSummary(slug, str(p.excerpt)),
    image: ownImage(str(p.featuredImage), ownHosts) || undefined,
    author: str(p.authorName) || undefined,
    publishedAt,
  };
}

/**
 * The body as it is shown: the platform's HTML with anything that could run
 * code removed. Posts are written by the site's own team in Tyashin admin, so
 * this is a second lock, not the first.
 */
export function cleanPostHtml(html: string, ownHosts: string[] = []): string {
  let out = html
    .replace(/<(script|style|iframe|object|embed|form)\b[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<(script|style|iframe|object|embed|form|link|meta|base)\b[^>]*>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*("|')\s*(javascript|data|vbscript):[^"']*\2/gi, '$1=$2#$2');
  // The post's own images and links to this site work on any of its hosts.
  for (const h of ownHosts) {
    const host = h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(`(href|src)=("|')https?://${host}(/[^"']*)?\\2`, 'gi'), (_m, a, q, path) => `${a}=${q}${path || '/'}${q}`);
  }
  return out;
}

export function toPost(p: ApiPost, ownHosts: string[]): BlogPost | null {
  const card = toCard(p, ownHosts);
  const content = str(p?.content);
  if (!card || !content) return null;
  return {
    ...card,
    updatedAt: str(p.updatedAt) || undefined,
    html: cleanPostHtml(content, ownHosts),
    faqs: extractFaqs(content),
    metaTitle: str(p.seo?.metaTitle) || undefined,
    metaDescription: str(p.seo?.metaDescription) || undefined,
    ogImage: ownImage(str(p.seo?.ogImage), ownHosts) || undefined,
  };
}

/** "21 December 2026". Empty for a missing or broken date. */
export function formatPostDate(iso: string): string {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

/** ?page= → a whole number from 1. */
export function pageNumber(raw: string | string[] | undefined): number {
  const n = Number.parseInt(Array.isArray(raw) ? raw[0] : (raw ?? ''), 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

async function api<T>(path: string): Promise<T | null> {
  const key = process.env.TYASHIN_API_KEY || '';
  if (!key) return null;
  const origin = (process.env.TYASHIN_API_URL || DEFAULT_API_ORIGIN).replace(/\/+$/, '');
  try {
    const res = await fetch(`${origin}/api/v1/public/blog${path}`, {
      headers: { 'X-API-Key': key, Accept: 'application/json' },
      cache: 'no-store',
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/** One page of published posts, in the API's order (pinned, then newest). */
export async function listPosts(page: number, ownHosts: string[]): Promise<BlogList> {
  const empty: BlogList = { posts: [], total: 0, page, totalPages: 0 };
  const json = await api<{ data?: unknown; meta?: { total?: number; totalPages?: number; page?: number } }>(
    `/posts?page=${page}&limit=${BLOG_PAGE_SIZE}`
  );
  if (!json || !Array.isArray(json.data)) return empty;
  const posts = (json.data as ApiPost[]).map((p) => toCard(p, ownHosts)).filter((p): p is BlogCard => p !== null);
  const total = json.meta?.total ?? posts.length;
  return {
    posts,
    total,
    page: json.meta?.page ?? page,
    totalPages: json.meta?.totalPages ?? (total > 0 ? Math.ceil(total / BLOG_PAGE_SIZE) : 0),
  };
}

/** One published post, or null (the route then answers 404). */
export async function getPost(slug: string, ownHosts: string[]): Promise<BlogPost | null> {
  if (!/^[a-z0-9][a-z0-9-]{0,199}$/i.test(slug)) return null;
  const json = await api<{ data?: ApiPost | null }>(`/posts/${encodeURIComponent(slug)}`);
  return json?.data ? toPost(json.data, ownHosts) : null;
}

/** Up to `limit` other posts for "Keep reading". */
export async function otherPosts(slug: string, limit: number, ownHosts: string[]): Promise<BlogCard[]> {
  const list = await listPosts(1, ownHosts);
  return list.posts.filter((p) => p.slug !== slug).slice(0, limit);
}
