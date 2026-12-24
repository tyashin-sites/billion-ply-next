import { Placeholder, type ImageBrief } from './Placeholder';
import { SectionHeading } from './SectionHeading';

export interface GalleryProps {
  eyebrow?: string;
  headline?: string;
  items: ImageBrief[];
}

export function Gallery({ headline, items }: GalleryProps) {
  return (
    <section className="section">
      <div className="container-x">
        {headline ? (
          <SectionHeading title={headline} />
        ) : null}
        <div
          className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-3 ${headline ? 'mt-10' : ''}`}
        >
          {items.map((img, i) => (
            <Placeholder
              key={i}
              image={img}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
