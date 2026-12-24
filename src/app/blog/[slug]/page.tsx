import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG, OWN_HOSTS, SUBSCRIBE } from '@/data/blog';
import { getPost, otherPosts } from '@/lib/blog';
import { pageMetadata, siteUrl, SITE } from '@/lib/seo';
import { breadcrumbLd, faqLd, organizationLd, websiteLd, ORG_ID } from '@/lib/schema';
import { Breadcrumbs, JsonLd } from '@/components/kit';
import { PostMeta, PostRow } from '@/components/custom/Blog';
import { BlogSubscribe } from '@/components/custom/BlogSubscribe';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

const abs = (url: string) => (url.startsWith('/') ? siteUrl(url) : url);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug, OWN_HOSTS);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const image = post.ogImage || post.image;
  const meta = pageMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.summary || BLOG.description,
    path,
    type: 'article',
    ...(image ? { image } : {}),
  });
  return {
    ...meta,
    alternates: {
      canonical: path,
      types: { 'application/rss+xml': [{ url: siteUrl(BLOG.rssPath), title: BLOG.h1 }] },
    },
    openGraph: {
      ...meta.openGraph,
      type: 'article',
      ...(post.publishedAt ? { publishedTime: post.publishedAt } : {}),
      ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPost(slug, OWN_HOSTS);
  if (!post) notFound();
  const more = await otherPosts(post.slug, 3, OWN_HOSTS);

  const path = `/blog/${post.slug}`;
  const url = siteUrl(path);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: BLOG.path },
    { name: post.title, path },
  ];
  const image = post.ogImage || post.image;
  // A byline that is the brand or its team is the organisation, not a person.
  const brandByline = !post.author || new RegExp(`${SITE.name}|team$`, 'i').test(post.author);
  const articleLd = {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.metaDescription || post.summary,
    ...(image ? { image: [abs(image)] } : {}),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    dateModified: post.updatedAt || post.publishedAt,
    author: brandByline ? { '@id': ORG_ID } : { '@type': 'Person', name: post.author },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: url,
    url,
  };
  // The cover is shown above the body unless the body already opens with it.
  const showCover = post.image && !post.html.includes(post.image);

  return (
    <>
      <JsonLd
        nodes={[
          organizationLd('Organization'),
          websiteLd(),
          breadcrumbLd(crumbs),
          articleLd,
          ...(post.faqs.length ? [faqLd(post.faqs)] : []),
        ]}
      />
      <Breadcrumbs items={crumbs} />
      <div className="container-x grid gap-x-12 gap-y-12 pb-16 pt-8 md:pt-10 lg:grid-cols-12">
        <article className="min-w-0 lg:col-span-8">
          <h1 className="tt-1">{post.title}</h1>
          <PostMeta post={post} className="mt-4" />
          {showCover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.image}
              alt=""
              width={1200}
              height={675}
              fetchPriority="high"
              decoding="async"
              className="bg-surface mt-8 aspect-[16/9] w-full rounded-md object-cover"
            />
          ) : null}
          <div className="prose-site blog-body mt-8" dangerouslySetInnerHTML={{ __html: post.html }} />
          <aside aria-labelledby="blog-sub-end-h" className="bg-surface mt-12 rounded-md p-6 md:p-8">
            <h2 id="blog-sub-end-h" className="tt-3">{SUBSCRIBE.heading}</h2>
            <p className="text-muted mb-5 mt-2">{SUBSCRIBE.promise}</p>
            <BlogSubscribe source="blog-end" id="blog-sub-end" />
          </aside>
        </article>
        <aside aria-labelledby="blog-more-h" className="self-start lg:sticky lg:top-24 lg:col-span-4">
          {more.length ? (
            <>
              <h2 id="blog-more-h" className="tt-3">Keep reading</h2>
              <ul className="divide-border border-border mt-4 divide-y border-b border-t">
                {more.map((p) => (
                  <li key={p.slug}>
                    <PostRow post={p} heading="h3" compact />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <p className="mt-6">
            <a href={BLOG.path} className="text-link">
              All articles
            </a>
          </p>
        </aside>
      </div>
    </>
  );
}
