import { CtaLink, type CtaProps } from './CtaLink';
import { Placeholder, type ImageBrief } from './Placeholder';

export interface HeroProps {
  /** split: copy left, photo right · centered: copy only (left-aligned). */
  variant: 'split' | 'centered';
  /** Shown as a plain line under the headline, only when it carries information. */
  eyebrow?: string;
  headline: string;
  sub?: string;
  primaryCta?: CtaProps;
  secondaryCta?: CtaProps;
  image?: ImageBrief;
  /**
   * The page's short answer, set directly under the H1 as plain text (AEO:
   * answer engines and no-JS readers see it at once).
   */
  answer?: string;
  /**
   * Replaces the photo (product visualisations). On desktop it sits beside
   * the copy, so the picture is on the first screen and the right half is
   * never blank; on smaller screens it follows the copy at full width.
   */
  band?: React.ReactNode;
}

/**
 * A hyphenated word ("solid-core") never splits across two lines: browsers
 * may break after a hyphen, so each such word is kept on one line.
 */
export function keepHyphenated(text: string): React.ReactNode[] {
  return text.split(/(\S+-\S+)/).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
}

function Copy({ eyebrow, headline, answer, sub, primaryCta, secondaryCta }: HeroProps) {
  return (
    <>
      <h1 className="tt-display">{keepHyphenated(headline)}</h1>
      {eyebrow ? <p className="kicker mt-4 mb-0">{eyebrow}</p> : null}
      {answer ? <p className="hero-answer lead mt-5">{answer}</p> : null}
      {sub ? <p className="lead mt-5">{sub}</p> : null}
      {primaryCta || secondaryCta ? (
        <div className="mt-7 flex flex-wrap gap-3">
          {primaryCta ? <CtaLink cta={primaryCta} /> : null}
          {secondaryCta ? <CtaLink cta={secondaryCta} variant="ghost" /> : null}
        </div>
      ) : null}
    </>
  );
}

/**
 * Page hero for inner pages. Text is visible at first paint: no entrance
 * animation (issue 100). The home page has its own hero (custom/HomeHero).
 */
export function Hero(props: HeroProps) {
  const { variant, image, band } = props;

  if (band) {
    return (
      <section className="pt-8 md:pt-10">
        <div className="container-x grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Copy {...props} />
          </div>
          <div className="lg:col-span-7">{band}</div>
        </div>
      </section>
    );
  }

  if (variant === 'centered' || !image) {
    return (
      <section className="pt-8 md:pt-10">
        <div className="container-x">
          <div className="max-w-3xl">
            <Copy {...props} />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-8 md:pt-10">
      <div className="container-x grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <Copy {...props} />
        </div>
        <div className="lg:col-span-6">
          <Placeholder image={image} priority className="rounded-md" />
        </div>
      </div>
    </section>
  );
}
