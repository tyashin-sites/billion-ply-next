import { GrainStrip, HeroStrip, HomeWoodlark, Audiences } from '@/components/custom/Home';
import { HomeHero } from '@/components/custom/HomeHero';
import { RangeGroups } from '@/components/custom/Answers';
import { copyMetadata } from '@/lib/seo';
import { CtaBand, Faq, JsonLd, Story, Testimonials } from '@/components/kit';
import type { CtaBandProps, StoryProps, TestimonialsProps } from '@/components/kit';
import { organizationLd, websiteLd, faqLd } from '@/lib/schema';
import { HOME } from '@/data/seo-content';

export const metadata = copyMetadata('/');

export default function Page() {
  return (
    <>
      <JsonLd nodes={[organizationLd("LocalBusiness"), websiteLd(), faqLd(HOME.faqs)]} />
      <HomeHero />
      <HeroStrip />
      <section className="section">
        <div className="container-x grid gap-6 lg:grid-cols-12 lg:gap-12">
          <h2 className="tt-2 lg:col-span-4">{HOME.answerHeading}</h2>
          <p className="text-[1.125rem] leading-relaxed lg:col-span-8">{HOME.answer}</p>
        </div>
      </section>
      <RangeGroups heading={HOME.rangeHeading} />
      <HomeWoodlark />
      <GrainStrip />
      <Story {...({
        variant: 'split',
        kicker: HOME.brandLine,
        headline: HOME.expertiseHeading,
        paragraphs: [HOME.brandSupport, HOME.expertise],
        image: {
          src: '/images/factory/factory-1.jpg',
          alt: 'Billionply warehouse with stacked boards',
          brief: 'Billionply warehouse with stacked boards',
          aspect: 'landscape',
        },
        imageSide: 'left',
        link: { label: 'About Billionply', href: '/about' },
      } satisfies StoryProps)} />
      <Testimonials {...({
        "eyebrow": "Client feedback",
        "headline": "Trusted by builders, architects and homeowners",
        "items": [
          {
            "quote": "Working with Billionply has been a game-changer for our projects. Their plywood and veneer products are not just of exceptional quality but also reflect a deep understanding of sustainable design. The team's commitment to detail and personalized service makes them a trusted partner in bringing our architectural visions to life.",
            "name": "Priyank Sharma",
            "role": "Builder"
          },
          {
            "quote": "Billionply veneer collection has transformed our interior projects. The natural beauty and durability of their products are unmatched. What sets them apart is their ability to tailor their offerings to our exact specifications, ensuring that each project is a perfect blend of aesthetics and functionality.",
            "name": "Rohan Mehta",
            "role": "Architect"
          },
          {
            "quote": "Choosing Billionply for our home renovation was the best decision we made. The veneers they provided added a touch of elegance to our interiors, and the quality is truly top-notch. From selection to installation, the experience was smooth, thanks to their knowledgeable and friendly staff.",
            "name": "Neha Singh",
            "role": "Homeowner"
          }
        ]
      } satisfies TestimonialsProps)} />
      <Audiences />
      <Faq headline="Good to know" items={HOME.faqs} />
      <CtaBand {...({
        "eyebrow": "Talk to Billionply",
        "headline": "Planning a project?",
        "body": "Tell us what you are building. We help you pick the board, send samples and connect you with your nearest dealer.",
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
