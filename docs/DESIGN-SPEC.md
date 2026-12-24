# Design spec — Billionply

**Thesis:** Leaf and grain: a three-generation maker shown through real wood, calm, crafted and easy to specify.

**Voice:** Plain, warm and exact. Speaks to architects, designers and manufacturers. No hype.

## Tokens (restyle of 24 Dec 2026, issue 100)
| Token | Value |
|---|---|
| Primary and only accent | #2F6B1E (text on it: #FFFFFF) |
| Background / surface | #FFFFFF / #F4F5F4 (light neutral grey) |
| Text / muted / border | #14231B / #4E5953 / #DFE2E0 |
| Ink (dark ground) | #14231B |
| Headings | Source Serif 4, Medium (one weight) |
| Text | Libre Franklin |
| Radius | 3 to 4 px, on buttons, tags, cards and images |
| Motion | The home hero slides only. Nothing else animates in. |

The brand kit's background, text and accent are not applied (it still holds the
earlier cream and oak): `BrandKitStyle` passes on the primary colour only.

## Banned (the user asked for the "AI-template look" to go)
- Small spaced-out capital labels above headings, with or without a dash. A line
  that carries information (a standard, a year, a count) is plain text (`.kicker`).
- A label that repeats its heading ("What it is" / "What a flush door is").
- 01, 02, 03 numbering on lists and groups.
- Cream grounds, terracotta or oak accents, gradient fills, glows, grain, shadows, card outlines.
- Pill buttons and pill tags; large rounded cards.
- Scroll progress bar, fade-in on sections, hover lifts and button sheen. Text is visible at first paint.
- Icons as decoration (quote marks, arrows on links, icon tiles). An icon stays only where it does a job (download, WhatsApp, contact rows in the footer).
- The same centred intro plus three equal cards down the page. Sections are heading-left, content-right; rows; image bands; one large quote at a time.
`tests/restyle.test.mjs` guards these.

## Home hero
Full-screen, one image at a time, text over a dark fade at bottom left, transparent
menu on top (solid after scrolling and on every other page). Five slides, named tabs,
about 7 s each, pause button; any click, swipe or key stops auto-play; no auto-play under
reduced motion. Slide data: `HERO_SLIDES` in `src/data/viz.ts`. The page's one `h1`
is the small line on slide 1.

## Product visualisations
The nine supplied renders are AI visualisations. They are drawn only through
`<Viz>` (or the home hero), always with the "Product visualisation" note and alt text
that says so. Never on Projects, never in Product schema, never called completed work,
and no species or design is named on one. To swap a file: replace
`assets-src/viz/<name>.webp` and run `node scripts/build-viz-images.mjs`.

## Archetype
b2b-catalogue · Plywood and decorative veneer manufacturing

## Pages
### Home — `/`
Billionply makes decorative veneer, marine plywood, block board, prelam and flexible ply and flush doors in Haryana. Since 1997, 1000+ dealers in India.

- **hero** (split): Real wood for interiors and furniture
- **stats**
- **features** (grid): Six products, made at our own plant
- **story** (split): Driven by the Purpose. Leading by Example.
- **testimonials**: Trusted by builders, architects and homeowners
- **faq**: Good to know
- **cta**: Planning a project?

### Products — `/products`
The Billionply range: decorative veneer (IS 1328), marine plywood (IS 710), block board (IS 1659), prelam and flexible plywood, and flush doors.

- **prose**: Six products, one standard of care
- **cta**: Planning a project?

### Decorative Veneer — `/products/decorative-veneer`
Billionply decorative veneer to IS 1328: natural, recon, teak, exotic, metallic, open-grain, rustic and dyed, with a 10 ft height option.

- **story** (split): What decorative veneer is
- **features** (list): Where decorative veneer is used
- **cta**: Using decorative veneer on a project?

### Marine Plywood — `/products/marine-plywood`
Billionply marine plywood to IS 710: hardwood core bonded with BWP resin, resists water, warping, delamination and fungus. Available in 10 ft sizes.

- **story** (split): What marine plywood is
- **features** (list): Where marine plywood is used
- **cta**: Using marine plywood on a project?

### Block Board — `/products/block-board`
Billionply block board to IS 1659: strong, moisture-resistant and dimensionally stable for furniture, doors, partitions and panelling. 10 ft sizes.

- **story** (split): What block board is
- **features** (list): Where block board is used
- **cta**: Using block board on a project?

### Prelam Plywood — `/products/prelam-plywood`
Billionply prelam plywood: a factory-pressed melamine finish that needs no extra surface work. For furniture, partitions, cabinets and modular interiors.

- **story** (split): What prelam plywood is
- **features** (list): Where prelam plywood is used
- **cta**: Using prelam plywood on a project?

### Flexible Plywood — `/products/flexible-plywood`
Billionply flexible plywood bends and curves without cracking. For curved furniture, architectural features, shopfitting, boats and stage design.

- **story** (split): What flexible plywood is
- **features** (list): Where flexible plywood is used
- **cta**: Using flexible plywood on a project?

### Flush Door — `/products/flush-door`
Billionply flush doors: solid core with sound insulation, resist warping, cracking and swelling. Smooth face ready for paint or polish, in a 10 ft size.

- **story** (split): What flush door is
- **features** (list): Where flush door is used
- **cta**: Using flush door on a project?

### Compare — `/compare`
Compare Billionply marine plywood, block board, prelam and flexible plywood, veneer and flush doors: water resistance, uses, IS standard and sizes.

- **prose**: Side by side
- **cta**: Planning a project?

### Guide — `/product-guide`
Which Billionply product for which job: interiors, doors, heavy-duty furniture and wet or harsh areas like kitchens, bathrooms and coastal homes.

- **prose**: Start from the job
- **cta**: Planning a project?

### Catalogues — `/catalogues`
Download Billionply catalogues: the full natural decorative veneer catalogue and the recon veneer catalogue, as PDF files you can share with clients.

- **prose**: Take the range with you
- **cta**: Planning a project?

### Dealers — `/dealers`
Find a Billionply dealer near you. Search by city, pincode or state, or contact us and we will connect you with your nearest dealer.

- **prose**: Search by city or state
- **cta**: Planning a project?

### Become a dealer — `/become-a-dealer`
Become a Billionply dealer. Join 1000+ dealers across India selling decorative veneer, plywood, block board and flush doors. Apply in two minutes.

- **prose**: Grow with Billionply
- **cta**: Planning a project?

### Samples — `/sample-request`
Architects and interior designers: request Billionply samples of decorative veneer, prelam, plywood, block board and flush doors for your next project.

- **prose**: See the grain before you specify
- **cta**: Planning a project?

### About — `/about`
Billionply (Jai Shiv Plywood Pvt. Ltd.): three generations of the Chhabra family in plywood and veneer since 1997. Our story, mission and leadership.

- **story** (split): A family craft, modern machines
- **stats**
- **features** (grid): Mission and vision
- **cta**: Planning a project?

### Certifications — `/certifications`
Billionply standards and certifications: decorative veneer to IS 1328, marine plywood to IS 710, block board to IS 1659, E1 grade and termite protection.

- **prose**: Made to Indian Standards
- **cta**: Planning a project?

### Projects — `/projects`
Billionply projects and gallery: 500+ completed projects, and a look inside our plant and warehouse in Bahadurgarh, Haryana.

- **prose**: From our plant to your interiors
- **cta**: Planning a project?

### Events — `/events`
Billionply at Matecia 2025: photos of our stand and team. Meet the people behind the boards at trade shows and exhibitions across India.

- **prose**: Matecia 2025
- **cta**: Planning a project?

### Contact — `/contact`
Contact Billionply: call +91 83444 44635, email sales@billionply.com, message us on WhatsApp or send an enquiry. Plant at Bahadurgarh, Haryana.

- **contact**: Talk to our team
- **cta**: Prefer WhatsApp?

### Privacy — `/privacy`
How Billionply (Jai Shiv Plywood Pvt. Ltd.) handles information sent through this website: enquiries, dealer applications and sample requests.

- **prose**: Privacy policy

### Terms — `/terms`
Terms of use for the Billionply website, run by Jai Shiv Plywood Pvt. Ltd. Product details, catalogues, downloads and links to other sites.

- **prose**: Terms of use

_Generated by Tyashin Website Studio. Edit through the Studio, not by hand._

## Blog (issue 100, 24 Dec 2026)

`/blog` and `/blog/<slug>` are this site's own pages (`src/app/blog`), in the same header, footer, fonts and colours as every other page. Posts are still written and published in Tyashin admin and read from the public blog API on each request (`src/lib/blog.ts`, server-only key).

- Still served by Tyashin, unchanged: `/blog/rss.xml`, the blog part of `/sitemap.xml`, and the sign-up address `/_tyashin/blog/subscribe` (list, confirmation email, unsubscribe link). The page shown after a reader opens the confirmation link is also Tyashin's.
- Sign-up wording lives in `src/data/blog.ts`. It is word for word what the shared blog page showed. If the wording is changed in Tyashin admin, change it there too.
- The blog reads no Brand Kit colours. Like the rest of the site it takes only the kit's primary colour.
- The project's page ownership must be `blog-index: storefront`, `blog-post: storefront`; otherwise Tyashin's shared blog page is served instead.
- No `loading.tsx` above the blog routes: it would send "200" before an unknown post's 404 is known.
- Index layout: newest post wide, then heading left and list right. Post layout: article left, "Keep reading" right. No labels, no card outlines, 4 px corners.

## Layout rules added 24 Dec 2026

- Home hero text and tabs start on the page container's left edge (`--hh-edge`), the same line as the logo.
- Range groups never leave a half-empty row (`rangeLayout` in `custom/Answers.tsx`): one product is one wide picture, two or four sit two by two, three sit three across, five are two over three.
- Product page tops with a visualisation: text left, picture right on desktop; the short answer stays directly under the `h1`.
- Hyphenated words in a page title ("solid-core") never split across lines (`keepHyphenated` in `kit/Hero.tsx`).
