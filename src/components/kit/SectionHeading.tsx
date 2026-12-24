import { cn } from '@/lib/utils';

/**
 * A section's heading. `kicker` is a line of plain text above the heading
 * for information the heading does not carry (a standard, a year, a count).
 *
 * `eyebrow` is accepted but NOT shown: the small spaced-out capital labels
 * were removed site-wide (issue 100, 24 Dec 2026). Do not bring them back;
 * use `kicker` only when the line carries information.
 */
export function SectionHeading({
  kicker,
  title,
  lead,
  as: Tag = 'h2',
  className,
}: {
  eyebrow?: string;
  kicker?: string;
  title: string;
  lead?: string;
  /** Kept for callers; headings are left-aligned everywhere. */
  center?: boolean;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div className={cn(className)}>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <Tag className={Tag === 'h1' ? 'tt-1' : 'tt-2'}>{title}</Tag>
      {lead ? <p className="lead mt-4">{lead}</p> : null}
    </div>
  );
}
