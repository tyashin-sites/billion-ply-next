'use client';

import { useRef, useState } from 'react';
import { SectionHeading } from './SectionHeading';

export interface TestimonialsProps {
  eyebrow?: string;
  headline?: string;
  /** Real quotes the customer supplied. */
  items: { quote: string; name: string; role?: string }[];
}

/**
 * One large quote at a time. The quotes sit in a sideways scroller (swipe,
 * trackpad or the buttons), so every quote is real, reachable HTML and
 * nothing is hidden. No quote-mark icons, no cards.
 */
export function Testimonials({ headline, items }: TestimonialsProps) {
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    const i = Math.max(0, Math.min(items.length - 1, n));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <section className="section bg-surface">
      <div className="container-x grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          {headline ? <SectionHeading title={headline} /> : null}
          {items.length > 1 ? (
            <div className="mt-6 flex items-center gap-3">
              <button type="button" className="btn btn-ghost" onClick={() => go(at - 1)} disabled={at === 0}>
                Previous
              </button>
              <button type="button" className="btn btn-ghost" onClick={() => go(at + 1)} disabled={at === items.length - 1}>
                Next
              </button>
              <span className="text-muted text-sm" aria-live="polite">
                {at + 1} of {items.length}
              </span>
            </div>
          ) : null}
        </div>
        <div
          ref={track}
          className="quote-track lg:col-span-8"
          tabIndex={0}
          role="group"
          aria-label="Client feedback"
          onScroll={(e) => {
            const el = e.currentTarget;
            setAt(Math.round(el.scrollLeft / Math.max(el.clientWidth, 1)));
          }}
        >
          {items.map((t) => (
            <figure key={t.name + t.quote.slice(0, 12)} className="m-0 pr-1">
              <blockquote className="font-heading text-[1.375rem] leading-snug md:text-[1.75rem]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <span className="font-semibold">{t.name}</span>
                {t.role ? <span className="text-muted">, {t.role}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
