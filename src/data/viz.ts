/**
 * Product visualisations supplied by the user (issue 100, 24 Dec 2026).
 *
 * These are AI visualisations, not photographs of completed work. Rules:
 *  - every one is shown with a "Product visualisation" note and alt text
 *    that says it is a visualisation (see components/custom/Viz.tsx);
 *  - never on /projects, never in Product schema, never called a project;
 *  - no species or design is named on a render until the client says which
 *    design it shows.
 *
 * Pages refer to an image by NAME only. The files are built from
 * assets-src/viz/<name>.webp by scripts/build-viz-images.mjs, so a new
 * export (for example one without the sparkle mark) replaces the old one
 * with no code change.
 */
export const VIZ_WIDTHS = [640, 1080, 1600, 2000] as const;

export const VIZ = {
  'veneer-dark-lobby': 'Visualisation of a dark figured veneer on a lobby wall and bench',
  'veneer-curved-reception': 'Visualisation of a reception with curved walls and desk finished in wood veneer',
  'veneer-walk-in-wardrobe': 'Visualisation of a walk-in wardrobe finished in wood veneer',
  'veneer-burl-bedroom': 'Visualisation of a bedroom wall finished in figured wood veneer',
  'veneer-pattern-lounge': 'Visualisation of a lounge with a patterned wood veneer wall',
  'marine-monsoon-verandah': 'Visualisation of stacked marine plywood on a covered verandah in heavy rain',
  'flush-door-hallway': 'Visualisation of a tall wood-finish door in a sunlit hallway',
  'commercial-warehouse-stacks': 'Visualisation of plywood stacks in a warehouse with morning light',
  'commercial-wardrobe-carcass': 'Visualisation of a wardrobe carcass built from plywood',
} as const;

export type VizName = keyof typeof VIZ;

export const VIZ_NOTE = 'Product visualisation';

export function vizSrc(name: VizName, width: number, format: 'avif' | 'webp' = 'webp'): string {
  return `/images/viz/${name}-${width}.${format}`;
}

export function vizSrcSet(name: VizName, format: 'avif' | 'webp'): string {
  return VIZ_WIDTHS.map((w) => `${vizSrc(name, w, format)} ${w}w`).join(', ');
}

/** Where each product's visualisation goes (hero of its page; home and /products cards). */
export const PRODUCT_VIZ: Record<string, { hero?: VizName; card?: VizName }> = {
  'decorative-veneer': { hero: 'veneer-curved-reception' },
  'marine-plywood': { hero: 'marine-monsoon-verandah', card: 'marine-monsoon-verandah' },
  'flush-door': { hero: 'flush-door-hallway', card: 'flush-door-hallway' },
  'commercial-plywood': { hero: 'commercial-wardrobe-carcass', card: 'commercial-warehouse-stacks' },
};

/** Decorative Veneer page: "Veneers in use". */
export const VENEERS_IN_USE: VizName[] = [
  'veneer-walk-in-wardrobe',
  'veneer-burl-bedroom',
  'veneer-pattern-lounge',
  'veneer-dark-lobby',
];

export interface HeroSlide {
  tab: string;
  image: VizName;
  /** Small line above the headline. On slide 1 it is the page's h1. */
  label: string;
  headline: string;
  text: string;
  links: [{ label: string; href: string }, { label: string; href: string }];
  /** Focal point on wide screens, on phones, and the scrim strength. */
  desktop: string;
  mobile: string;
  /** Phones: image height, so the subject stays above the text. */
  mobileHeight?: string;
  scrim: number;
}

/** The approved home hero (prototype in issue 100). Order is the user's. */
export const HERO_SLIDES: HeroSlide[] = [
  {
    tab: 'Veneers',
    image: 'veneer-dark-lobby',
    label: 'Decorative veneers, plywood and flush doors',
    headline: 'Infusing nature into interiors',
    text: 'Teak, natural and recon veneers from a library of 400+ species, up to 10 ft tall.',
    links: [
      { label: 'Explore veneers', href: '/products/decorative-veneer' },
      { label: 'Request samples', href: '/sample-request' },
    ],
    desktop: '62% 50%',
    mobile: '66% 50%',
    scrim: 0.84,
  },
  {
    tab: 'Marine plywood',
    image: 'marine-monsoon-verandah',
    label: 'Marine plywood',
    headline: 'Built for water. Made to IS 710.',
    text: 'Hardwood bonded with boiling water-proof resin, for kitchens, bathrooms and coastal homes.',
    links: [
      { label: 'See marine plywood', href: '/products/marine-plywood' },
      { label: 'Talk to our team', href: '/contact' },
    ],
    desktop: '60% 60%',
    mobile: '70% 50%',
    mobileHeight: '58%',
    scrim: 0.6,
  },
  {
    tab: 'Billionply Doors',
    image: 'flush-door-hallway',
    label: 'Billionply Doors',
    headline: 'Solid to the core.',
    text: 'Solid-core flush doors in 30, 32 and 35 mm, in MR and BWP grades, up to 10 ft tall.',
    links: [
      { label: 'Explore doors', href: '/products/flush-door' },
      { label: 'Request samples', href: '/sample-request' },
    ],
    desktop: '60% 50%',
    mobile: '67% 50%',
    scrim: 0.5,
  },
  {
    tab: 'Commercial plywood',
    image: 'commercial-warehouse-stacks',
    label: 'New: commercial plywood',
    headline: 'Strong boards behind every room.',
    text: 'MR and BWP grades from 6 to 25 mm, in sizes up to 10 x 4 ft.',
    links: [
      { label: 'See the range', href: '/products/commercial-plywood' },
      { label: 'Talk to our team', href: '/contact' },
    ],
    desktop: '62% 50%',
    mobile: '80% 50%',
    scrim: 0.55,
  },
  {
    tab: 'Natural grain',
    image: 'veneer-curved-reception',
    label: 'Natural and recon veneers',
    headline: 'Every leaf, its own grain.',
    text: 'One-of-a-kind natural sheets, or recon veneers that match across a whole wall.',
    links: [
      { label: 'Compare veneers', href: '/compare' },
      { label: 'Download catalogue', href: '/catalogues' },
    ],
    desktop: '60% 50%',
    mobile: '62% 50%',
    scrim: 0.8,
  },
];
