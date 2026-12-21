import { copyMetadata } from '@/lib/seo';
import { Breadcrumbs, Contact, CtaBand, JsonLd } from '@/components/kit';
import type { ContactProps, CtaBandProps } from '@/components/kit';
import { organizationLd, websiteLd, breadcrumbLd } from '@/lib/schema';
import { CONTACT_LOCATION } from '@/data/seo-content';
import { TEL_URL } from '@/config/site';

export const metadata = copyMetadata('/contact');

const CRUMBS = [{"name":"Home","path":"/"},{"name":"Contact","path":"/contact"}];

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("LocalBusiness"), websiteLd(), breadcrumbLd(CRUMBS)]} />
      <Breadcrumbs items={CRUMBS} />
      <Contact {...({
        "eyebrow": "Contact",
        "headline": "Contact Billionply",
        "body": "Questions about a product, a quantity or a project? Send an enquiry, call, or message us on WhatsApp.",
        "showMap": true,
        "form": true,
        "headingLevel": "h1"
      } satisfies ContactProps)} />
      <section className="section pt-0">
        <div className="container-x max-w-3xl">
          <h2 className="tt-2">{CONTACT_LOCATION.heading}</h2>
          <p className="mt-5 text-[1.125rem] leading-relaxed">
            {CONTACT_LOCATION.text.split(CONTACT_LOCATION.phone)[0]}
            {TEL_URL ? (
              <a href={TEL_URL} className="text-primary underline underline-offset-4">{CONTACT_LOCATION.phone}</a>
            ) : CONTACT_LOCATION.phone}
            {CONTACT_LOCATION.text.split(CONTACT_LOCATION.phone)[1]}
          </p>
        </div>
      </section>
      <CtaBand {...({
        "eyebrow": "Talk to Billionply",
        "headline": "Prefer WhatsApp?",
        "body": "Message us and we reply during working hours.",
        "primaryCta": {
          "label": "Send an enquiry",
          "href": "/contact"
        },
        "secondaryCta": {
          "label": "Chat on WhatsApp",
          "href": "https://wa.me/918287903410"
        }
      } satisfies CtaBandProps)} />
    </>
  );
}
