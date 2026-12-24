import Link from 'next/link';
import { Download } from 'lucide-react';
import { BRAND, WHATSAPP_URL } from '@/config/site';
import {
  getProduct,
  prelamFinishes,
  products,
  veneerFinishes,
  veneerRanges,
  type Product,
} from '@/data/products';
import { catalogues } from '@/data/catalogues';
import { PAGE_COPY, PRODUCT_ANSWERS } from '@/data/seo-content';
import { Hero, SectionHeading } from '@/components/kit';
import { TrackedLink } from './TrackedLink';
import { PRODUCT_VIZ, VENEERS_IN_USE } from '@/data/viz';
import { Viz } from './Viz';

const STANDARD_TEXT: Record<string, string> = {
  'IS 1328': 'IS 1328 is the Indian Standard for veneered decorative plywood.',
  'IS 710': 'IS 710 is the Indian Standard for marine plywood.',
  'IS 1659': 'IS 1659 is the Indian Standard for block boards.',
};

/** The enquiry / sample / catalogue / WhatsApp actions under a product's intro. */
export function ProductActions({ slug }: { slug: string }) {
  const p = getProduct(slug);
  if (!p) return null;
  const cat = p.catalogue ? catalogues[p.catalogue] : undefined;
  return (
    <section className="pb-2 pt-0">
      <div className="container-x flex flex-wrap gap-3">
        <Link href="/contact" className="btn btn-primary">Enquire about {p.name.toLowerCase()}</Link>
        <Link href="/sample-request" className="btn btn-ghost">Request a sample</Link>
        {cat ? (
          <TrackedLink href={cat.href} event="catalogue_download" props={{ catalogue: cat.key, location: `product-${slug}` }} className="btn btn-ghost">
            <Download className="h-4 w-4" aria-hidden /> Download catalogue
          </TrackedLink>
        ) : null}
        {WHATSAPP_URL ? (
          <TrackedLink href={WHATSAPP_URL} event="whatsapp_click" props={{ location: `product-${slug}` }} className="btn btn-ghost">
            WhatsApp
          </TrackedLink>
        ) : null}
      </div>
    </section>
  );
}

/** Technical spec + features + BIS block. Empty spec fields stay hidden. */
export function ProductSpec({ slug }: { slug: string }) {
  const p = getProduct(slug);
  if (!p) return null;
  const rows = (p.spec ?? []).filter((s) => s.value);
  return (
    <section className="section bg-surface">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <h2 className="tt-2">Technical specification</h2>
          {p.standard ? (
            <p className="mt-4">
              <strong className="font-semibold">BIS / Indian Standard: {p.standard}.</strong>{' '}
              <span className="text-muted">{STANDARD_TEXT[p.standard]} Billionply {p.name.toLowerCase()} is made to {p.standard}.</span>{' '}
              <Link href="/certifications" className="text-link">Certifications</Link>
            </p>
          ) : null}
          {p.tenFoot ? (
            <p className="mt-4">
              <strong className="font-semibold">10 ft sizes.</strong>{' '}
              <span className="text-muted">For tall doors and high walls with fewer joints.</span>
            </p>
          ) : null}
        </div>
        <div className="lg:col-span-8">
          <table className="w-full text-[15px]">
            <tbody className="divide-border border-border divide-y border-b border-t">
              {rows.map((s) => (
                <tr key={s.label}>
                  <th scope="row" className="text-muted w-2/5 py-3 pr-6 text-left align-top font-medium">{s.label}</th>
                  <td className="py-3">{s.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3 className="tt-3 mt-10">Features</h3>
          <ul className="plain-list mt-4 grid gap-x-10 sm:grid-cols-2">
            {(p.features ?? []).map((f) => (
              <li key={f} className="!mt-0 py-1">{f}</li>
            ))}
          </ul>
          <p className="text-muted mt-6 text-sm">
            Need thicknesses, sizes or a spec sheet for a tender? <Link href="/contact" className="text-link">Ask our team</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}

/** Decorative Veneer: the supplied room visualisations. Not projects; no species named. */
export function VeneersInUse() {
  const [first, ...rest] = VENEERS_IN_USE;
  return (
    <section className="section">
      <div className="container-x">
        <h2 className="tt-2">Veneers in use</h2>
        <div className="mt-8 grid gap-3 sm:gap-4">
          <Viz name={first} sizes="(min-width: 1280px) 1200px, 100vw" className="aspect-[16/9] rounded-md lg:aspect-[21/9]" />
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {rest.map((name) => (
              <Viz key={name} name={name} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[3/2] rounded-md" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Decorative veneer: the seven ranges, their catalogues, Dyed, and the Woodlark card. */
export function VeneerRanges() {
  return (
    <section className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title="Solutions for every corner" />
          <TrackedLink href={catalogues.natural.href} event="catalogue_download" props={{ catalogue: 'natural', location: 'veneer-ranges' }} className="btn btn-primary">
            <Download className="h-4 w-4" aria-hidden /> Download catalogue
          </TrackedLink>
        </div>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {veneerRanges.map((v) => {
            const cat = v.catalogue ? catalogues[v.catalogue] : undefined;
            return (
              <li key={v.slug} id={v.slug} className="card scroll-mt-28 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.image} alt={`Billionply ${v.name.toLowerCase()} swatch`} width={900} height={675} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                <div className="p-5">
                  <h3 className="tt-3">{v.name}</h3>
                  {v.blurb ? <p className="text-muted mt-2 text-sm">{v.blurb}</p> : null}
                  {v.page ? (
                    <Link href={v.page} className="text-link mt-3 block text-sm">
                      About {v.name.toLowerCase()}
                    </Link>
                  ) : null}
                  {cat ? (
                    <TrackedLink href={cat.href} event="catalogue_download" props={{ catalogue: cat.key, location: `veneer-range-${v.slug}` }} className="text-link mt-3 inline-flex items-center gap-1.5 text-sm">
                      <Download className="h-4 w-4" aria-hidden /> {cat.title}
                    </TrackedLink>
                  ) : null}
                </div>
              </li>
            );
          })}
          <li className="card ink on-dark overflow-hidden">
            <TrackedLink href={BRAND.woodlark.url} event="woodlark_click" props={{ location: 'veneer-ranges' }} className="flex h-full flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/veneers/hybrid-woodlark.jpg" alt="Woodlark premium hybrid veneer surface" width={900} height={675} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-t-md object-cover" />
              <span className="flex flex-1 flex-col p-5">
                <span className="tt-3">Premium Hybrid Veneer by Woodlark</span>
                <span className="text-paper/75 mt-2 flex-1 text-sm">Explore the range at woodlarkveneer.com.</span>
                <span className="text-link mt-4 text-sm">Visit woodlarkveneer.com</span>
              </span>
            </TrackedLink>
          </li>
        </ul>
        {veneerFinishes.length ? (
          <div className="mt-14">
            <h3 className="tt-3">More finishes</h3>
            <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {veneerFinishes.map((f) => (
                <li key={f.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={f.image} alt={f.name} width={600} height={600} loading="lazy" decoding="async" className="aspect-square w-full rounded-sm object-cover" />
                  <p className="text-muted mt-2 text-sm">{f.name}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function PrelamFinishes() {
  return (
    <section className="section bg-surface">
      <div className="container-x">
        <SectionHeading title="Colours, textures and finishes" lead="A selection of prelam finishes. Ask for samples of the full range." />
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
          {prelamFinishes.map((f) => (
            <li key={f.image}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f.image} alt={f.alt} width={600} height={600} loading="lazy" decoding="async" className="aspect-square w-full rounded-sm object-cover" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/products/${p.slug}`} className="group block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.image} alt={p.imageAlt} width={900} height={600} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-md object-cover" />
      <span className="tt-3 mt-3 block underline-offset-4 group-hover:underline">{p.name}</span>
      {p.standard || p.tenFoot ? (
        <span className="text-muted mt-1 block text-sm">{[p.standard, p.tenFoot ? '10 ft sizes' : null].filter(Boolean).join(', ')}</span>
      ) : null}
      <span className="text-muted mt-1 block text-[15px]">{p.cardLine}</span>
    </Link>
  );
}

/** All six products, with the Woodlark card after them. */
export function ProductGrid() {
  return (
    <section className="section">
      <div className="container-x">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.slug}>
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
        <WoodlarkCard location="products" />
      </div>
    </section>
  );
}

/** "Often specified with": every other product (no dead-end product pages). */
export function RelatedProducts({ slug }: { slug: string }) {
  const others = products.filter((p) => p.slug !== slug);
  return (
    <section className="section bg-surface">
      <div className="container-x">
        <h2 className="tt-2">Often specified with</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 lg:grid-cols-6">
          {others.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.imageAlt} width={600} height={400} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-sm object-cover" />
                <span className="mt-2 block font-semibold underline-offset-4 group-hover:underline">{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WoodlarkCard({ location }: { location: string }) {
  return (
    <TrackedLink href={BRAND.woodlark.url} event="woodlark_click" props={{ location }} className="card group mt-2 grid overflow-hidden md:grid-cols-[0.5fr_1.5fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/veneers/hybrid-woodlark.jpg" alt="Woodlark premium hybrid veneer surface" width={900} height={600} loading="lazy" decoding="async" className="h-40 w-full object-cover md:h-full" />
      <span className="flex flex-wrap items-center justify-between gap-4 p-6 md:p-8">
        <span>
          <span className="tt-3 block">Premium Hybrid Veneer by Woodlark</span>
          <span className="text-muted mt-1 block text-[15px]">Explore the range at woodlarkveneer.com.</span>
        </span>
        <span className="text-link text-sm">Visit Woodlark</span>
      </span>
    </TrackedLink>
  );
}

/**
 * Product page hero: the title and short answer, then the supplied
 * visualisation as a wide band where the product has one (data/viz.ts).
 * Other products show their own product photo beside the title. The line
 * under the title is plain text and only carries facts (standard, grades).
 */
export function ProductHero({ slug, eyebrow }: { slug: string; title?: string; eyebrow?: string }) {
  const p = getProduct(slug);
  if (!p) return null;
  const copy = PAGE_COPY[`/products/${slug}`];
  const answer = PRODUCT_ANSWERS[slug]?.shortAnswer;
  const viz = PRODUCT_VIZ[slug]?.hero;
  return (
    <Hero
      variant="split"
      eyebrow={eyebrow}
      headline={copy?.h1 ?? p.name}
      answer={answer}
      sub={answer ? undefined : p.cardLine}
      image={{ src: p.image, alt: p.imageAlt, brief: p.imageAlt, aspect: p.image.endsWith('flexible-plywood.jpg') ? 'square' : 'landscape' }}
      band={viz ? <Viz name={viz} priority sizes="(min-width: 1280px) 700px, (min-width: 1024px) 56vw, 100vw" className="aspect-[16/9] rounded-md lg:aspect-[4/3]" /> : undefined}
    />
  );
}

/** Home "The range": the six products as photo cards. */
export function ProductRange({ title }: { eyebrow?: string; title: string }) {
  return (
    <section className="section">
      <div className="container-x">
        <SectionHeading title={title} className="max-w-3xl" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.slug}>
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
