import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '@/config/site';
import { veneerRanges } from '@/data/products';
import { HOME } from '@/data/seo-content';
import { TrackedLink } from './TrackedLink';
import { WoodlarkCard } from './Product';
import { Viz } from './Viz';

/**
 * The plain strip directly under the home hero: the paragraph, category
 * links and trust line that used to sit in the old hero, so no copy or link
 * was lost when the hero became full-screen images.
 */
export function HeroStrip() {
  return (
    <section className="bg-surface py-10 md:py-12">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="font-semibold">{HOME.eyebrow}</p>
          <p className="mt-3 text-[1.0625rem] leading-relaxed">{HOME.text}</p>
          <ul className="text-muted mt-5 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
            {HOME.trustLine.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
        <nav aria-label="Product categories" className="lg:col-span-5">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {HOME.categoryLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-link">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap gap-3">
            <Link href="/products" className="btn btn-primary">Explore products</Link>
            <Link href="/catalogues" className="btn btn-ghost">Download catalogue</Link>
          </p>
        </nav>
      </div>
    </section>
  );
}

/** Real veneer swatches, as a still row (no moving strip). */
export function GrainStrip() {
  return (
    <section aria-labelledby="grain-h" className="section">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="grain-h" className="tt-2">Every leaf, its own grain</h2>
            <p className="text-muted mt-2">400+ veneer species.</p>
          </div>
          <Link href="/products/decorative-veneer" className="text-link">
            See decorative veneer
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-4 gap-2 sm:gap-3 lg:grid-cols-8">
          {veneerRanges.map((v) => (
            <li key={v.slug}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={v.image} alt={`Billionply ${v.name.toLowerCase()} swatch`} width={416} height={555} loading="lazy" decoding="async" className="aspect-[3/4] w-full rounded-sm object-cover" />
              <p className="text-muted mt-2 text-sm leading-tight">{v.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Woodlark card under the home product range. */
export function HomeWoodlark() {
  return (
    <section className="pb-4">
      <div className="container-x">
        <WoodlarkCard location="home" />
      </div>
    </section>
  );
}

/** Audiences from the owner's plan: specifiers first, then dealers. */
export function Audiences() {
  return (
    <section className="section">
      <div className="container-x grid gap-12">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Viz name="veneer-walk-in-wardrobe" sizes="(min-width: 1024px) 58vw, 100vw" className="aspect-[16/9] rounded-md" />
          </div>
          <div className="lg:col-span-5">
            <p className="kicker">Architects and interior designers</p>
            <h2 className="tt-2">Specify with samples in hand</h2>
            <p className="text-muted mt-3">Ask for veneer, prelam and plywood samples for your next project, and download our catalogues.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/sample-request" className="btn btn-primary">Request samples</Link>
              <Link href="/catalogues" className="btn btn-ghost">Catalogues</Link>
            </div>
          </div>
        </div>
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/factory/factory-3.jpg" alt="Billionply warehouse stock" width={1080} height={648} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-md object-cover" />
          </div>
          <div className="lg:order-1 lg:col-span-7">
            <p className="kicker">Dealers and distributors</p>
            <h2 className="tt-2">Grow with Billionply</h2>
            <p className="text-muted mt-3 max-w-xl">Join 1000+ dealers across India. Tell us about your firm and the brands you carry.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/become-a-dealer" className="btn btn-primary">Become a dealer</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Floating WhatsApp button on every page (the brief asks for WhatsApp everywhere). */
export function WhatsAppFloat() {
  if (!WHATSAPP_URL) return null;
  return (
    <TrackedLink
      href={WHATSAPP_URL}
      event="whatsapp_click"
      props={{ location: 'floating' }}
      ariaLabel="Chat with Billionply on WhatsApp"
      className="bg-primary text-primary-contrast fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full md:bottom-7 md:right-7"
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </TrackedLink>
  );
}
