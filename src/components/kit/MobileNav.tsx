'use client';

import Link from 'next/link';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CtaLink, type CtaProps } from './CtaLink';
import { NavChildLink } from './NavChildLink';
import type { NavItem } from '@/lib/site-config';

/**
 * Full-screen menu on the ink ground. Portalled to <body> (the blurred sticky
 * header would otherwise become the containing block). CSS transitions only.
 * A11y: aria-expanded/controls, role=dialog, Escape closes, focus managed,
 * body scroll locked while open.
 */
export function MobileNav({ nav, cta }: { nav: NavItem[]; cta: CtaProps | null }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) firstLinkRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  const panel = open ? (
    <div
      id="mobile-nav-panel"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="on-dark ink fixed inset-0 z-[70] overflow-y-auto lg:hidden"
    >
      <div
        className="relative flex min-h-full flex-col px-5 pb-8"
        style={{ paddingBottom: 'calc(2rem + env(safe-area-inset-bottom))' }}
      >
        <div className="flex h-[72px] items-center justify-between">
          <span className="font-heading text-lg font-medium">Menu</span>
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="border-paper/40 inline-flex h-11 w-11 items-center justify-center rounded-sm border"
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span className="absolute left-0 top-1/2 h-px w-full rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-full -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav aria-label="Primary" className="mt-4">
          <ul className="divide-paper/15 border-paper/15 divide-y border-t">
            {[{ label: 'Home', href: '/' }, ...nav].map((item, i) => (
              <li key={item.href}>
                <Link
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={close}
                  className="block py-4"
                >
                  <span className="font-heading text-[1.625rem] font-medium leading-none">
                    {item.label}
                  </span>
                </Link>
                {item.children?.length ? (
                  <ul className="grid gap-y-2 pb-4 pl-4">
                    {item.children.map((c) => (
                      <li key={`${c.href ?? ''}${c.label}`}>
                        <NavChildLink
                          item={c}
                          onClick={close}
                          className={`hover:text-paper ${c.depth ? 'text-paper/70 text-sm' : 'text-paper/85 text-[15px]'}`}
                          labelClassName="text-paper/70 pt-1 text-sm font-semibold"
                        />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>
        {cta ? (
          <div className="mt-8">
            <CtaLink cta={cta} className="w-full py-4 text-base" />
          </div>
        ) : null}
      </div>
    </div>
  ) : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label="Open menu"
        className="nav-toggle border-border text-foreground inline-flex h-11 w-11 items-center justify-center rounded-sm border lg:hidden"
      >
        <span className="relative block h-3 w-5" aria-hidden>
          <span className="absolute left-0 top-0 h-px w-full bg-current" />
          <span className="absolute left-0 top-1/2 h-px w-3/4 bg-current" />
          <span className="absolute bottom-0 left-0 h-px w-full bg-current" />
        </span>
      </button>
      {mounted && panel ? createPortal(panel, document.body) : null}
    </>
  );
}
