import { CtaLink, type CtaProps } from './CtaLink';

export interface CtaBandProps {
  eyebrow?: string;
  headline: string;
  body?: string;
  primaryCta: CtaProps;
  secondaryCta?: CtaProps;
  /** Small factual line under the buttons (hours policy, response time). */
  note?: string;
}

/** The closing band: the question on the left, the two actions on the right. */
export function CtaBand({ headline, body, primaryCta, secondaryCta, note }: CtaBandProps) {
  return (
    <section className="section on-dark ink">
      <div className="container-x grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="tt-1">{headline}</h2>
          {body ? <p className="lead text-paper/85 mt-4">{body}</p> : null}
        </div>
        <div className="lg:col-span-5 lg:justify-self-end">
          <div className="flex flex-wrap gap-3">
            <CtaLink cta={primaryCta} />
            {secondaryCta ? <CtaLink cta={secondaryCta} variant="ghost" /> : null}
          </div>
          {note ? <p className="text-paper/70 mt-4 text-sm">{note}</p> : null}
        </div>
      </div>
    </section>
  );
}
