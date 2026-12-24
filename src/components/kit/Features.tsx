import Link from 'next/link';
import { SectionHeading } from './SectionHeading';

export interface FeatureItem {
  title: string;
  /** Optional: a row with nothing to add beyond its title shows the title only. */
  body?: string;
  /** Kept for callers; icons are no longer drawn as decoration. */
  icon?: string;
  /** Optional site route the item links to. */
  href?: string;
}

export interface FeaturesProps {
  /** grid: titled paragraphs side by side · list: a plain list beside the heading */
  variant: 'grid' | 'list' | 'alternating';
  eyebrow?: string;
  headline: string;
  intro?: string;
  items: FeatureItem[];
  columns?: 2 | 3 | 4;
  dark?: boolean;
}

const COLS = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
};

function Title({ it }: { it: FeatureItem }) {
  return it.href ? (
    <Link href={it.href} className="text-link">
      {it.title}
    </Link>
  ) : (
    <>{it.title}</>
  );
}

/** No numbering, no icon tiles, no boxes: a heading with plain text beside it. */
export function Features({ variant, headline, intro, items, columns = 3, dark }: FeaturesProps) {
  const titlesOnly = items.every((it) => !it.body);
  return (
    <section className={dark ? 'section on-dark ink' : 'section'}>
      <div className="container-x grid gap-6 lg:grid-cols-12 lg:gap-12">
        <SectionHeading title={headline} lead={intro} className="lg:col-span-4" />
        <div className="lg:col-span-8">
          {variant === 'list' && titlesOnly ? (
            <ul className="plain-list grid gap-x-10 text-[1.0625rem] sm:grid-cols-2">
              {items.map((it) => (
                <li key={it.title} className="!mt-0 py-1">
                  <Title it={it} />
                </li>
              ))}
            </ul>
          ) : variant === 'list' ? (
            <dl className="divide-border border-border divide-y border-t">
              {items.map((it) => (
                <div key={it.title} className="grid gap-2 py-5 md:grid-cols-3 md:gap-8">
                  <dt className="tt-3">
                    <Title it={it} />
                  </dt>
                  <dd className="text-muted md:col-span-2">{it.body}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className={`grid gap-x-10 gap-y-8 ${COLS[Math.min(columns, 3) as 2 | 3]}`}>
              {items.map((it) => (
                <div key={it.title} className="border-primary border-t-2 pt-4">
                  <h3 className="tt-3">
                    <Title it={it} />
                  </h3>
                  {it.body ? <p className="text-muted mt-2 leading-relaxed">{it.body}</p> : null}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
