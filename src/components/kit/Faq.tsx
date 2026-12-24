import { SectionHeading } from './SectionHeading';

export interface FaqProps {
  eyebrow?: string;
  headline?: string;
  items: { q: string; a: string }[];
}

/**
 * Every question and answer is visible in the server HTML (issue 100: AEO
 * wants answers on the page, not behind an accordion). The page's FAQPage
 * JSON-LD must list the same items. Heading on the left, answers across the
 * rest of the width (no narrow column with an empty half).
 */
export function Faq({ headline, items }: FaqProps) {
  return (
    <section className="section">
      <div className="container-x grid gap-6 lg:grid-cols-12 lg:gap-12">
        {headline ? <SectionHeading title={headline} className="self-start lg:sticky lg:top-24 lg:col-span-4" /> : null}
        <dl className={`divide-border border-border divide-y border-b border-t ${headline ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          {items.map((it) => (
            <div key={it.q} className="py-5">
              <dt className="font-heading text-[1.1875rem] font-medium">{it.q}</dt>
              <dd className="text-muted mt-2 leading-relaxed">{it.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
