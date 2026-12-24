import { VIZ, VIZ_NOTE, vizSrc, vizSrcSet, type VizName } from '@/data/viz';

/**
 * A supplied product visualisation with its note. Always use this component
 * for the renders: it carries the "Product visualisation" label and the alt
 * text that says so. Never use it on /projects.
 */
export function Viz({
  name,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  className = 'aspect-[16/9]',
  priority = false,
  position,
}: {
  name: VizName;
  sizes?: string;
  /** Sets the frame (aspect ratio or height). */
  className?: string;
  priority?: boolean;
  /** CSS object-position, when the crop needs a focal point. */
  position?: string;
}) {
  return (
    <span className={`viz ${className}`}>
      <picture>
        <source type="image/avif" srcSet={vizSrcSet(name, 'avif')} sizes={sizes} />
        <source type="image/webp" srcSet={vizSrcSet(name, 'webp')} sizes={sizes} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={vizSrc(name, 1080)}
          alt={VIZ[name]}
          width={1600}
          height={900}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          style={position ? { objectPosition: position } : undefined}
        />
      </picture>
      <span className="viz-note">{VIZ_NOTE}</span>
    </span>
  );
}
