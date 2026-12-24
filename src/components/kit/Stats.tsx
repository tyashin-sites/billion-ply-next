import { SectionHeading } from './SectionHeading';

export interface StatsProps {
  eyebrow?: string;
  headline?: string;
  /** Only numbers the customer actually gave. */
  items: { value: string; label: string }[];
  dark?: boolean;
}

const COLS: Record<number, string> = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};

export function Stats({ headline, items, dark }: StatsProps) {
  const cols = COLS[Math.min(Math.max(items.length, 1), 4)];
  return (
    <section className={dark ? 'section on-dark ink' : 'section'}>
      <div className="container-x">
        {headline ? <SectionHeading title={headline} /> : null}
        <dl className={`grid gap-x-8 gap-y-8 ${cols} ${headline ? 'mt-10' : ''}`}>
          {items.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className={`mt-2 ${dark ? 'text-paper/80' : 'text-muted'}`}>{s.label}</dt>
              <dd className="font-heading text-4xl font-medium md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
