'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES, VIZ, VIZ_NOTE, vizSrc, vizSrcSet } from '@/data/viz';

const INTERVAL_MS = 7000;
// Phones show a tall crop of a wide image, so ask for more than the screen width.
const SIZES = '(max-width: 700px) 60vh, 100vw';

/**
 * Home hero: one full-screen image at a time, text over a dark fade at the
 * bottom left, named slide tabs and a pause button (prototype approved by the
 * user, issue 100).
 *
 * - All slide text is real HTML in the server response. Slide 1's small line
 *   is the page's only h1.
 * - Slide 1's image loads first, at high priority (it is the LCP element and
 *   is never hidden). The other images are added after the page has loaded.
 * - Auto-play runs about 7 s a slide. Any click, swipe or key press inside
 *   the hero stops it; it never starts under prefers-reduced-motion.
 */
export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [armed, setArmed] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = HERO_SLIDES.length;

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);
  const stop = useCallback(() => setPlaying(false), []);

  // Start auto-play (unless reduced motion) and fetch the other images once
  // the page has loaded, so they never compete with slide 1.
  useEffect(() => {
    const start = () => {
      setArmed(true);
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(true);
    };
    if (document.readyState === 'complete') {
      start();
      return;
    }
    window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => window.clearInterval(t);
  }, [playing, count]);

  return (
    <section
      className={`home-hero${playing ? ' playing' : ''}`}
      aria-roledescription="carousel"
      aria-label="Billionply products"
      onClickCapture={(e) => {
        // The pause button toggles; every other click stops auto-play.
        if (!(e.target as HTMLElement).closest('.hh-pause')) stop();
      }}
      onKeyDownCapture={(e) => {
        if (e.key === 'Tab') return;
        if ((e.target as HTMLElement).closest('.hh-pause')) return;
        stop();
        if (e.key === 'ArrowRight') go(index + 1);
        if (e.key === 'ArrowLeft') go(index - 1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const d = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(d) > 50) {
          go(index + (d < 0 ? 1 : -1));
          stop();
        }
      }}
    >
      {HERO_SLIDES.map((s, n) => {
        const on = n === index;
        const Head = n === 0 ? 'p' : 'h2';
        return (
          <div
            key={s.image}
            className={`hh-slide${on ? ' on' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${n + 1} of ${count}: ${s.tab}`}
            inert={!on}
            style={
              {
                '--d': s.desktop,
                '--m': s.mobile,
                '--l': s.scrim,
                '--mh': s.mobileHeight ?? '100%',
              } as React.CSSProperties
            }
          >
            {n === 0 || armed ? (
              <picture>
                <source type="image/avif" srcSet={vizSrcSet(s.image, 'avif')} sizes={SIZES} />
                <source type="image/webp" srcSet={vizSrcSet(s.image, 'webp')} sizes={SIZES} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={vizSrc(s.image, 1600)}
                  alt={VIZ[s.image]}
                  width={1600}
                  height={900}
                  loading="eager"
                  fetchPriority={n === 0 ? 'high' : 'low'}
                  decoding={n === 0 ? 'sync' : 'async'}
                />
              </picture>
            ) : null}
            <div className="hh-copy">
              {n === 0 ? <h1 className="hh-label">{s.label}</h1> : <p className="hh-label">{s.label}</p>}
              <Head className="hh-head">{s.headline}</Head>
              <p className="hh-txt">{s.text}</p>
              <Link href={s.links[0].href} className="hh-btn hh-b1">
                {s.links[0].label}
              </Link>
              <Link href={s.links[1].href} className="hh-btn hh-b2">
                {s.links[1].label}
              </Link>
            </div>
          </div>
        );
      })}
      <p className="hh-viz-note">{VIZ_NOTE}</p>
      <div className="hh-ctrl">
        {HERO_SLIDES.map((s, n) => (
          <button
            key={s.image}
            type="button"
            aria-label={`Show ${s.tab}`}
            aria-current={n === index ? 'true' : undefined}
            onClick={() => go(n)}
          >
            {s.tab}
          </button>
        ))}
        <button type="button" className="hh-pause" onClick={() => setPlaying((p) => !p)}>
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
    </section>
  );
}
