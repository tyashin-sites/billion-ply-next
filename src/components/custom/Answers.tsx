import Link from 'next/link';
import { getProduct } from '@/data/products';
import {
  GUIDE_ANSWERS,
  PRODUCT_ANSWERS,
  RANGE_GROUPS,
  getRangePage,
  type RangeGroup,
  type Section,
} from '@/data/seo-content';
import { Faq, SectionHeading } from '@/components/kit';
import { BRAND } from '@/config/site';
import { TrackedLink } from './TrackedLink';
import { PRODUCT_VIZ, type VizName } from '@/data/viz';
import { Viz } from './Viz';

/**
 * A product or range page by slug: name, card line and card picture. The
 * picture is the supplied visualisation where one is assigned
 * (data/viz.ts), else the product's own photo.
 */
export function rangeItem(slug: string) {
  const viz: VizName | null = PRODUCT_VIZ[slug]?.card ?? null;
  const p = getProduct(slug);
  if (p) return { slug, name: p.name, viz, image: p.image as string | null, imageAlt: p.imageAlt as string | null, cardLine: p.cardLine };
  const r = getRangePage(slug);
  if (r) return { slug, name: r.name, viz, image: r.image, imageAlt: r.imageAlt, cardLine: r.cardLine };
  throw new Error(`Unknown product slug ${slug}`);
}

function SectionBody({ s }: { s: Section }) {
  if (s.kind === 'table') {
    return (
      <>
        <div className="border-border mt-6 overflow-x-auto rounded-md border">
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <thead className="bg-surface">
              <tr>
                {s.columns.map((c, i) =>
                  i === 0 && !c ? (
                    <td key={i} className="w-40 px-5 py-3" />
                  ) : i === 0 ? (
                    <th key={c} scope="col" className="text-muted w-40 px-5 py-3 font-medium">{c}</th>
                  ) : (
                    <th key={c} scope="col" className="font-heading px-5 py-3 text-base">{c}</th>
                  )
                )}
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {s.rows.map((r) => (
                <tr key={r[0]} className="align-top">
                  <th scope="row" className="text-muted px-5 py-3 font-medium">{r[0]}</th>
                  {r.slice(1).map((cell, i) => (
                    <td key={i} className="px-5 py-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {s.note ? <p className="text-muted mt-4 text-[15px]">{s.note}</p> : null}
      </>
    );
  }
  if (s.kind === 'list') {
    return (
      <>
        <ul className="plain-list mt-6">
          {s.items.map((it) => (
            <li key={it.label ?? it.text}>
              {it.label ? <strong className="font-semibold">{it.label}: </strong> : null}
              {it.href ? (
                <Link href={it.href} className="text-link">{it.text}</Link>
              ) : (
                it.text
              )}
            </li>
          ))}
        </ul>
        {s.note ? <p className="text-muted mt-5 text-[15px]">{s.note}</p> : null}
      </>
    );
  }
  if (s.kind === 'steps') {
    return (
      <ol className="mt-6 grid list-decimal gap-3 pl-6">
        {s.items.map((it) => (
          <li key={it}>{it}</li>
        ))}
      </ol>
    );
  }
  return <p className="mt-4 text-[1.0625rem]">{s.text}</p>;
}

/**
 * The marketing sections for a product page (tables, lists, steps): heading
 * on the left, content on the right. `media` adds a picture to a section,
 * keyed by the section heading: `above` spans the row over it, `beside` sits
 * under the heading, next to the table.
 */
export function AnswerSections({
  slug,
  media = {},
}: {
  slug: string;
  media?: Record<string, { above?: React.ReactNode; beside?: React.ReactNode }>;
}) {
  const a = PRODUCT_ANSWERS[slug];
  if (!a?.sections.length) return null;
  return (
    <section className="section">
      <div className="container-x grid gap-12">
        {a.sections.map((s) => {
          const m = media[s.heading];
          return (
            <div key={s.heading} id={s.id} className="scroll-mt-28">
              {m?.above ? <div className="mb-8">{m.above}</div> : null}
              <div className="grid gap-4 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <h2 className="tt-2">{s.heading}</h2>
                  {m?.beside ? <div className="mt-5 max-w-xs">{m.beside}</div> : null}
                </div>
                <div className="min-w-0 lg:col-span-8 [&>*:first-child]:mt-0">
                  <SectionBody s={s} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** The product page FAQ, every answer visible (JSON-LD from productFaqs()). */
export function ProductFaq({ slug }: { slug: string }) {
  const a = PRODUCT_ANSWERS[slug];
  if (!a?.faqs.length) return null;
  return <Faq headline="Frequently asked questions" items={a.faqs} />;
}

/**
 * How a group's cards sit, so no row is left half empty (issue 100):
 * one product is a single wide picture; two or four sit two by two; three
 * sit three across; five are two wide over three. On a phone the first card
 * of an odd group takes the full width.
 */
export function rangeLayout(count: number): { grid: string; item: (i: number) => string; frame: (i: number) => string; sizes: (i: number) => string } {
  const HALF = '(min-width: 1024px) 30vw, 46vw';
  const THIRD = '(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 46vw';
  const FULL = '(min-width: 1024px) 62vw, 100vw';
  if (count === 1) {
    return { grid: 'grid-cols-1', item: () => '', frame: () => 'aspect-[16/9] lg:aspect-[21/9]', sizes: () => FULL };
  }
  if (count === 3) {
    return {
      grid: 'grid-cols-2 sm:grid-cols-3',
      item: (i) => (i === 0 ? 'col-span-2 sm:col-span-1' : ''),
      frame: (i) => (i === 0 ? 'aspect-[16/9] sm:aspect-[3/2]' : 'aspect-[3/2]'),
      sizes: (i) => (i === 0 ? '(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 100vw' : THIRD),
    };
  }
  if (count === 5) {
    return {
      grid: 'grid-cols-2 sm:grid-cols-6',
      item: (i) => (i === 0 ? 'col-span-2 sm:col-span-3' : i === 1 ? 'sm:col-span-3' : 'sm:col-span-2'),
      frame: (i) => (i === 0 ? 'aspect-[16/9] sm:aspect-[3/2]' : 'aspect-[3/2]'),
      sizes: (i) => (i === 0 ? '(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 100vw' : i === 1 ? HALF : THIRD),
    };
  }
  // Two, four, six…: two by two. Any other odd count: first card full width.
  return {
    grid: 'grid-cols-2',
    item: (i) => (count % 2 === 1 && i === 0 ? 'col-span-2' : ''),
    frame: (i) => (count % 2 === 1 && i === 0 ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[3/2]'),
    sizes: (i) => (count % 2 === 1 && i === 0 ? FULL : HALF),
  };
}

function RangeCard({ slug, frame = 'aspect-[3/2]', sizes = '(min-width: 1024px) 30vw, 46vw' }: { slug: string; frame?: string; sizes?: string }) {
  const it = rangeItem(slug);
  return (
    <Link href={`/products/${slug}`} className="group block">
      {it.viz ? (
        <Viz name={it.viz} sizes={sizes} className={`${frame} rounded-md`} />
      ) : it.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={it.image} alt={it.imageAlt ?? ''} width={900} height={600} loading="lazy" decoding="async" className={`${frame} w-full rounded-md object-cover`} />
      ) : null}
      <span className="tt-3 mt-3 block underline-offset-4 group-hover:underline">{it.name}</span>
      <span className="text-muted mt-1 block text-[15px]">{it.cardLine}</span>
    </Link>
  );
}

function WoodlarkRangeCard({ frame = 'aspect-[3/2]' }: { frame?: string }) {
  return (
    <TrackedLink href={BRAND.woodlark.url} event="woodlark_click" props={{ location: 'products-hierarchy' }} className="group block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/veneers/hybrid-woodlark.jpg" alt="Woodlark premium hybrid veneer surface" width={900} height={600} loading="lazy" decoding="async" className={`${frame} w-full rounded-md object-cover`} />
      <span className="tt-3 mt-3 block underline-offset-4 group-hover:underline">Hybrid Veneer by Woodlark</span>
      <span className="text-muted mt-1 block text-[15px]">Premium hybrid veneer, at woodlarkveneer.com (opens the Woodlark site).</span>
    </TrackedLink>
  );
}

/**
 * The range, group by group: the group's name and text on the left, its
 * products in two columns on the right. Home uses marketing's groups;
 * /products passes the client hierarchy.
 */
export function RangeGroups({ heading, groups = RANGE_GROUPS }: { heading?: string; eyebrow?: string; groups?: RangeGroup[] }) {
  return (
    <section className="section">
      <div className="container-x">
        {heading ? <SectionHeading title={heading} className="max-w-3xl" /> : null}
        <div className={`divide-border divide-y ${heading ? 'border-border mt-8 border-t' : ''}`}>
          {groups.map((g) => {
            const lay = rangeLayout(g.slugs.length + (g.woodlark ? 1 : 0));
            return (
              <div key={g.title} className="grid gap-6 py-10 first:pt-8 lg:grid-cols-12 lg:gap-12">
                <div className="self-start lg:sticky lg:top-24 lg:col-span-4">
                  <h3 className="tt-3">{g.title}</h3>
                  <p className="text-muted mt-2">{g.text}</p>
                </div>
                <ul className={`grid gap-x-4 gap-y-7 sm:gap-x-5 lg:col-span-8 ${lay.grid}`}>
                  {g.slugs.map((slug, i) => (
                    <li key={slug} className={lay.item(i)}>
                      <RangeCard slug={slug} frame={lay.frame(i)} sizes={lay.sizes(i)} />
                    </li>
                  ))}
                  {g.woodlark ? (
                    <li className={lay.item(g.slugs.length)}>
                      <WoodlarkRangeCard frame={lay.frame(g.slugs.length)} />
                    </li>
                  ) : null}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Product guide: the direct-answer table above the use groups. */
export function GuideAnswers() {
  return (
    <section className="section pb-0">
      <div className="container-x grid gap-4 lg:grid-cols-12 lg:gap-12">
        <h2 className="tt-2 lg:col-span-4">Quick answers</h2>
        <div className="border-border overflow-x-auto rounded-md border lg:col-span-8">
          <table className="w-full min-w-[480px] text-left text-[15px]">
            <thead className="bg-surface">
              <tr>
                <th scope="col" className="px-5 py-3 font-medium">Where</th>
                <th scope="col" className="px-5 py-3 font-medium">Use</th>
              </tr>
            </thead>
            <tbody className="divide-border divide-y">
              {GUIDE_ANSWERS.map((r) => (
                <tr key={r.where}>
                  <th scope="row" className="px-5 py-3 font-normal">{r.where}</th>
                  <td className="px-5 py-3">
                    {r.links.length === 1 ? (
                      <Link href={`/products/${r.links[0]}`} className="text-link">
                        {r.use}
                      </Link>
                    ) : (
                      // Marketing's own words, one link per "or" part.
                      r.use.split(' or ').map((label, i) => (
                        <span key={r.links[i] ?? label}>
                          {i ? ' or ' : ''}
                          <Link href={`/products/${r.links[i] ?? r.links[0]}`} className="text-link">
                            {label}
                          </Link>
                        </span>
                      ))
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
