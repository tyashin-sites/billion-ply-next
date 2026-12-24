'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Marks the header `is-solid` once the page has scrolled, so the home page's
 * transparent header turns solid when it leaves the top of the hero. Bar
 * height never changes (CLS law). On pages without the hero the class has no
 * visible effect.
 */
export function HeaderScroll() {
  const pathname = usePathname();
  useEffect(() => {
    const header = document.querySelector('.site-header');
    if (!header) return;
    const update = () => header.classList.toggle('is-solid', window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);
  return null;
}
