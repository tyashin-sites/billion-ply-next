import { SUBSCRIBE } from '@/data/blog';
import { formatPostDate, type BlogCard } from '@/lib/blog';
import { BlogSubscribe } from './BlogSubscribe';

/** "21 December 2026 · Billionply Team", as plain text. */
export function PostMeta({ post, className = '' }: { post: Pick<BlogCard, 'publishedAt' | 'author'>; className?: string }) {
  const date = formatPostDate(post.publishedAt);
  if (!date && !post.author) return null;
  return (
    <p className={`text-muted text-sm ${className}`}>
      {date ? <time dateTime={post.publishedAt}>{date}</time> : null}
      {date && post.author ? ' · ' : ''}
      {post.author ?? ''}
    </p>
  );
}

/**
 * Cover image, cropped to the frame. The title beside it names the post, so
 * the picture is decorative for screen readers.
 */
export function PostImage({ post, className, priority = false }: { post: BlogCard; className: string; priority?: boolean }) {
  if (!post.image) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={post.image}
      alt=""
      width={1200}
      height={800}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={`bg-surface w-full rounded-md object-cover ${className}`}
    />
  );
}

/** The newest post, wide: picture left, title and summary right. */
export function LeadPost({ post }: { post: BlogCard }) {
  return (
    // Plain <a>: every blog page is a fresh server render.
    <a href={`/blog/${post.slug}`} className="group grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
      <span className="block lg:col-span-7">
        <PostImage post={post} className="aspect-[16/9]" priority />
      </span>
      <span className="block lg:col-span-5">
        <h2 className="tt-1 underline-offset-4 group-hover:underline">{post.title}</h2>
        {post.summary ? <span className="text-muted mt-4 block text-[1.0625rem] leading-relaxed">{post.summary}</span> : null}
        <PostMeta post={post} className="mt-4" />
      </span>
    </a>
  );
}

/** One post in a list: small picture, title, summary, date. */
export function PostRow({ post, heading: Heading = 'h2', compact = false }: { post: BlogCard; heading?: 'h2' | 'h3'; compact?: boolean }) {
  return (
    <a href={`/blog/${post.slug}`} className="group flex gap-4 py-6 sm:gap-6">
      {post.image ? (
        <span className={`block shrink-0 ${compact ? 'w-24' : 'w-28 sm:w-44'}`}>
          <PostImage post={post} className="aspect-[3/2]" />
        </span>
      ) : null}
      <span className="block min-w-0">
        <Heading className={`${compact ? 'font-heading text-[1.0625rem] font-medium leading-snug' : 'tt-3'} underline-offset-4 group-hover:underline`}>{post.title}</Heading>
        {!compact && post.summary ? <span className="text-muted mt-2 hidden text-[15px] leading-relaxed sm:block">{post.summary}</span> : null}
        <PostMeta post={post} className="mt-2" />
      </span>
    </a>
  );
}

/** The sign-up, as a grey band: heading left, form right. */
export function SubscribeBand({ source, id }: { source: 'blog-index' | 'blog-end'; id: string }) {
  return (
    <section aria-labelledby={`${id}-h`} className="section bg-surface">
      <div className="container-x grid gap-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 id={`${id}-h`} className="tt-2">{SUBSCRIBE.heading}</h2>
          <p className="text-muted mt-3">{SUBSCRIBE.promise}</p>
        </div>
        <div className="lg:col-span-8">
          <BlogSubscribe source={source} id={id} />
        </div>
      </div>
    </section>
  );
}
