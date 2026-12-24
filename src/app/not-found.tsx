import Link from 'next/link';
import { siteConfig } from '@/config/site';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container-x max-w-3xl">
        <h1 className="tt-display">That page is not here.</h1>
        <p className="lead mt-6">
          The address may be out of date, or the page has moved. Here is where most people are
          heading.
        </p>
        <ul className="plain-list mt-8">
          {[{ label: 'Home', href: '/' }, ...siteConfig.nav].map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="text-link">
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
