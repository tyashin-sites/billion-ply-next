import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG, OWN_HOSTS } from '@/data/blog';
import { listPosts, pageNumber } from '@/lib/blog';
import { pageMetadata, siteUrl } from '@/lib/seo';
import { breadcrumbLd, organizationLd, websiteLd, ORG_ID } from '@/lib/schema';
import { Breadcrumbs, JsonLd } from '@/components/kit';
import { LeadPost, PostRow, SubscribeBand } from '@/components/custom/Blog';

// A fresh server render on every request: a post published in Tyashin admin
// shows at once, and the page answers 404 while the blog has no posts.
export const dynamic = 'force-dynamic';

const CRUMBS = [
  { name: 'Home', path: '/' },
  { name: 'Blog', path: BLOG.path },
];

type Props = { searchParams: Promise<{ page?: string | string[] }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const page = pageNumber((await searchParams).page);
  const meta = pageMetadata({ title: BLOG.title, description: BLOG.description, path: BLOG.path });
  return {
    ...meta,
    alternates: {
      canonical: page > 1 ? `${BLOG.path}?page=${page}` : BLOG.path,
      types: { 'application/rss+xml': [{ url: siteUrl(BLOG.rssPath), title: BLOG.h1 }] },
    },
  };
}

export default async function BlogIndexPage({ searchParams }: Props) {
  const page = pageNumber((await searchParams).page);
  const list = await listPosts(page, OWN_HOSTS);
  if (!list.posts.length) notFound();

  const [lead, ...rest] = page === 1 ? list.posts : [null, ...list.posts];
  const blogLd = {
    '@type': 'Blog',
    '@id': `${siteUrl(BLOG.path)}#blog`,
    url: siteUrl(BLOG.path),
    name: BLOG.h1,
    description: BLOG.description,
    publisher: { '@id': ORG_ID },
    blogPost: list.posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.title,
      url: siteUrl(`/blog/${p.slug}`),
      ...(p.publishedAt ? { datePublished: p.publishedAt } : {}),
    })),
  };

  return (
    <>
      <JsonLd nodes={[organizationLd('Organization'), websiteLd(), breadcrumbLd(CRUMBS), blogLd]} />
      <Breadcrumbs items={CRUMBS} />
      <section className="pt-8 md:pt-10">
        <div className="container-x">
          <h1 className="tt-display">{BLOG.h1}</h1>
          <p className="lead mt-5">{BLOG.lead}</p>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          {lead ? <LeadPost post={lead} /> : null}
          {rest.length ? (
            // Heading left, list right, as on the rest of the site: no
            // half-empty row whatever the number of posts.
            <div className={`grid gap-4 lg:grid-cols-12 lg:gap-12 ${lead ? 'border-border mt-12 border-t pt-10' : ''}`}>
              <h2 className="tt-2 lg:col-span-4">{lead ? 'More articles' : 'Articles'}</h2>
              <ul className="divide-border border-border divide-y border-b lg:col-span-8 [&>li:first-child>a]:pt-0">
                {rest.map((p) =>
                  p ? (
                    <li key={p.slug}>
                      <PostRow post={p} heading="h3" />
                    </li>
                  ) : null
                )}
              </ul>
            </div>
          ) : null}
          {list.totalPages > 1 ? (
            <nav aria-label="Blog pages" className="mt-10 flex flex-wrap items-center gap-6">
              {page > 1 ? (
                <a href={page === 2 ? BLOG.path : `${BLOG.path}?page=${page - 1}`} rel="prev" className="text-link">
                  Newer articles
                </a>
              ) : null}
              <span className="text-muted text-sm">
                Page {page} of {list.totalPages}
              </span>
              {page < list.totalPages ? (
                <a href={`${BLOG.path}?page=${page + 1}`} rel="next" className="text-link">
                  Older articles
                </a>
              ) : null}
            </nav>
          ) : null}
        </div>
      </section>
      <SubscribeBand source="blog-index" id="blog-sub-index" />
    </>
  );
}
