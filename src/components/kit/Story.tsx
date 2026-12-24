import { Placeholder, type ImageBrief } from './Placeholder';
import { SectionHeading } from './SectionHeading';

export interface StoryProps {
  variant: 'split' | 'stacked';
  eyebrow?: string;
  /** A plain line above the heading, when it carries information. */
  kicker?: string;
  headline: string;
  paragraphs: string[];
  image?: ImageBrief;
  imageSide?: 'left' | 'right';
  /** Label/value facts ("Founded", "2011"). Only facts the customer gave. */
  facts?: { label: string; value: string }[];
  /** One text link under the copy ("About Billionply"). */
  link?: { label: string; href: string };
}

export function Story({ variant, kicker, headline, paragraphs, image, imageSide = 'right', facts, link }: StoryProps) {
  const body = (
    <>
      <div className="prose-site text-muted">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {facts?.length ? (
        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.label}>
              <dt className="text-muted text-sm">{f.label}</dt>
              <dd className="font-heading text-lg font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {link ? (
        <p className="mt-5">
          <a href={link.href} className="text-link">
            {link.label}
          </a>
        </p>
      ) : null}
    </>
  );
  // No photo: heading on the left, text on the right.
  if (variant === 'stacked' || !image) {
    return (
      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-12 lg:gap-12">
          <SectionHeading kicker={kicker} title={headline} className="lg:col-span-4" />
          <div className="lg:col-span-8">{body}</div>
        </div>
      </section>
    );
  }
  return (
    <section className="section">
      <div className="container-x grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div className={`lg:col-span-6 ${imageSide === 'left' ? 'lg:order-1' : 'lg:order-2'}`}>
          <Placeholder image={image} sizes="(min-width: 1024px) 50vw, 100vw" className="rounded-md" />
        </div>
        <div className={`lg:col-span-6 ${imageSide === 'left' ? 'lg:order-2' : 'lg:order-1'}`}>
          <SectionHeading kicker={kicker} title={headline} />
          <div className="mt-5">{body}</div>
        </div>
      </div>
    </section>
  );
}
