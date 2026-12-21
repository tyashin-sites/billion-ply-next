/**
 * SEO / AEO / LLM copy from marketing (tyashin-platform issue 100, requester
 * comment of 25 Nov 2026). Titles, descriptions, H1s, short answers, tables
 * and FAQs live here so the pages, the FAQPage JSON-LD, /llms.txt and
 * /llms-full.txt all read the same words.
 *
 * Round 5 (requester comments of 25 Nov 2026): grades, thicknesses and
 * sizes for commercial plywood, block board and flush doors come from the
 * client's sheet. Certification is written "ISO 9001:2015" only, with no certificate
 * number, logo or accreditation mark. No BIS licence numbers are shown for now.
 * Commercial plywood has no IS number and no photo of its own. No
 * foundingDate in schema (1997/1998/2004 is open with the client).
 */

export interface PageCopy {
  title: string;
  description: string;
  h1: string;
}

export const PAGE_COPY: Record<string, PageCopy> = {
  '/': {
    title: 'Decorative Veneer & Plywood Manufacturer | Billionply',
    description:
      'Billionply is a plywood and veneer manufacturer in Haryana, near Delhi: teak, natural and recon veneers, marine and commercial plywood, flush doors.',
    h1: 'Decorative veneers, plywood and flush doors',
  },
  '/products': {
    title: 'Veneers, Plywood, Block Board & Flush Doors | Billionply',
    description:
      'Explore Billionply veneers, marine and commercial plywood, block board, prelam and flexible plywood, and flush doors. Compare uses, sizes and standards.',
    h1: 'Veneers, plywood, block board and flush doors',
  },
  '/products/decorative-veneer': {
    title: 'Decorative Veneers: Teak & Non-Teak | Billionply',
    description:
      'Decorative veneers to IS 1328 in teak and non-teak woods: natural, recon, dyed, metallic and more. For furniture, walls and doors, up to 10 ft tall.',
    h1: 'Decorative veneers in teak and non-teak',
  },
  '/products/natural-veneer': {
    title: 'Natural Veneers in Teak & Non-Teak | Billionply',
    description:
      'Natural wood veneers in teak and non-teak: oak, walnut, ash, sapele, wenge and more. Every sheet has its own grain. Request samples from Billionply.',
    h1: 'Natural veneers in teak and non-teak',
  },
  '/products/teak-veneer': {
    title: 'Teak Veneers for Furniture, Walls & Doors | Billionply',
    description:
      'Billionply teak veneers bring teak grain to furniture, wall panelling and doors. See how natural teak compares with recon teak, and request samples.',
    h1: 'Teak veneers',
  },
  '/products/recon-veneer': {
    title: 'Recon Veneers: Consistent Grain & Colour | Billionply',
    description:
      'Recon veneers from Billionply give a consistent, repeatable grain for large walls and matching furniture. Teak, walnut, oak and wenge looks.',
    h1: 'Recon veneers',
  },
  '/products/marine-plywood': {
    title: 'Marine Plywood (IS 710, BWP Grade) | Billionply',
    description:
      'Billionply marine plywood to IS 710: hardwood bonded with BWP resin for kitchens, bathrooms and coastal areas. Available in 10 ft sizes.',
    h1: 'Marine plywood (IS 710)',
  },
  '/products/commercial-plywood': {
    title: 'Commercial Plywood: MR & BWP, 6-25 mm | Billionply',
    description:
      'Billionply commercial plywood in MR and BWP grades: 6, 8, 12, 16, 18 and 25 mm, in sizes from 8 x 4 ft to 10 x 4 ft. For furniture and interiors.',
    h1: 'Commercial plywood in MR and BWP grades',
  },
  '/products/block-board': {
    title: 'Block Board: MR & BWP, 16-25 mm | Billionply',
    description:
      'Billionply block boards in MR and BWP grades: 16, 19, 22 and 25 mm, from 8 x 4 ft to 10 x 4 ft. For furniture, doors, partitions and panelling.',
    h1: 'Block boards in MR and BWP grades',
  },
  '/products/prelam-plywood': {
    title: 'Prelam Plywood for Modular Interiors | Billionply',
    description:
      'Prelam plywood with a factory-pressed melamine surface for furniture, cabinets, partitions and wall panels. No extra surface finishing needed.',
    h1: 'Prelam plywood',
  },
  '/products/flexible-plywood': {
    title: 'Flexible Plywood (Bendy Ply) | Billionply',
    description:
      'Flexible plywood, or bendy ply, for curved furniture, architectural elements, shopfitting and set design. Bends without cracking or breaking.',
    h1: 'Flexible plywood',
  },
  '/products/flush-door': {
    title: 'Flush Doors: MR & BWP, 30-35 mm | Billionply Doors',
    description:
      'Billionply Doors: solid-core flush doors in MR and BWP grades, in 30, 32 and 35 mm. Smooth face ready for paint or polish, up to 10 ft.',
    h1: 'Billionply Doors: solid-core flush doors',
  },
  '/compare': {
    title: 'Compare Veneer, Plywood, Block Board & Doors | Billionply',
    description:
      'Compare decorative veneer, marine plywood, block board, prelam, flexible plywood and flush doors by use, water resistance, IS standard and size.',
    h1: 'Compare veneers, plywood and doors',
  },
  '/product-guide': {
    title: 'Which Plywood or Veneer Should I Use? | Billionply',
    description:
      'Choose the right plywood, veneer or door for kitchens, bathrooms, wardrobes, walls and furniture with this short guide from Billionply.',
    h1: 'Which plywood or veneer should you use?',
  },
  '/catalogues': {
    title: 'Veneer Catalogues to Download | Billionply',
    description:
      'Download the Billionply natural veneer and recon veneer catalogues as PDF files to plan interiors and share with clients.',
    h1: 'Veneer catalogues',
  },
  '/dealers': {
    title: 'Find a Plywood & Veneer Dealer | Billionply',
    description:
      'Find a Billionply plywood, veneer and flush door dealer. Search by city, pincode or state, or ask our team to connect you with one.',
    h1: 'Find a Billionply dealer',
  },
  '/become-a-dealer': {
    title: 'Plywood & Veneer Dealership | Billionply',
    description:
      'Become a Billionply dealer for decorative veneers, plywood, block board and flush doors. Join a network of 1000+ dealers across India.',
    h1: 'Become a Billionply dealer',
  },
  '/sample-request': {
    title: 'Request Veneer & Plywood Samples | Billionply',
    description:
      'Architects and interior designers can request Billionply samples of veneer, plywood, prelam, block board and flush doors for a project.',
    h1: 'Request veneer and plywood samples',
  },
  '/certifications': {
    title: 'Standards & Certifications | Billionply',
    description:
      'Billionply is ISO 9001:2015 certified. See the Indian Standards behind our range: IS 1328 veneer, IS 710 marine plywood and IS 1659 block board.',
    h1: 'Standards and certifications',
  },
  '/about': {
    title: 'Plywood & Veneer Manufacturer Since 1997 | Billionply',
    description:
      'Billionply, from Jai Shiv Plywood Pvt. Ltd., is a plywood, veneer and flush door manufacturer in Bahadurgarh, Haryana. Meet the family behind it.',
    h1: 'Plywood and veneer expertise, built over three generations',
  },
  '/projects': {
    title: 'Projects and Gallery | Billionply',
    description:
      'See Billionply plywood and veneer stock and facilities in Bahadurgarh, Haryana, from a company with 500+ completed projects.',
    h1: 'Billionply projects and gallery',
  },
  '/events': {
    title: 'Events and Exhibitions | Billionply',
    description:
      'Photos of the Billionply team and stand at industry exhibitions, including Matecia. See our veneers, plywood and doors on display.',
    h1: 'Billionply events and exhibitions',
  },
  '/contact': {
    title: 'Contact Billionply: Plywood Manufacturer near Delhi',
    description:
      'Contact Billionply in Bahadurgarh, Haryana, on the Delhi-Rohtak Road. Call +91 83444 44635, message us on WhatsApp or send an enquiry.',
    h1: 'Contact Billionply',
  },
};

export function pageCopy(path: string): PageCopy {
  const c = PAGE_COPY[path];
  if (!c) throw new Error(`No page copy for ${path}`);
  return c;
}

/** Section 6: company description for LLMs and schema. */
export const COMPANY_ONE_LINE =
  'Billionply is a plywood, veneer and flush door manufacturer in Bahadurgarh, Haryana, next to Delhi: decorative veneers (teak and non-teak), recon veneers, marine and commercial plywood, block board, prelam and flexible plywood, and flush doors.';

export const COMPANY_SHORT =
  'Billionply is a plywood, veneer and flush door manufacturer, a brand of Jai Shiv Plywood Pvt. Ltd., based in Bahadurgarh, Haryana, next to Delhi. Its range covers decorative veneers (natural, teak, non-teak and recon), marine plywood made to IS 710, commercial plywood in MR and BWP grades (6 to 25 mm), block board made to IS 1659 (16 to 25 mm), prelam plywood, flexible plywood and flush doors (30 to 35 mm). Decorative veneer is made to IS 1328. The company is ISO 9001:2015 certified, has been in the industry since 1997, and works with 1000+ dealers across India.';

/** The user's target keywords, for Organization `knowsAbout`. */
export const KNOWS_ABOUT = [
  'Decorative Veneers',
  'Teak Veneers',
  'Non-Teak Veneers',
  'Natural Veneers',
  'Recon Veneers',
  'Marine Plywood',
  'Commercial Plywood',
  'Block Board',
  'Prelam Plywood',
  'Flexible Plywood',
  'Flush Doors',
];

export interface Faq {
  q: string;
  a: string;
}

/** `id` gives the section an anchor (e.g. /products/natural-veneer#non-teak). */
export type Section = { id?: string } & (
  | { kind: 'table'; heading: string; columns: string[]; rows: string[][]; note?: string }
  | { kind: 'list'; heading: string; items: { label?: string; text: string; href?: string }[]; note?: string }
  | { kind: 'steps'; heading: string; items: string[] }
  | { kind: 'text'; heading: string; text: string; lead?: string }
);

export interface ProductAnswer {
  shortAnswer: string;
  sections: Section[];
  faqs: Faq[];
}

/** Client sheet (25 Nov 2026): one size range for all three board lines. */
export const SHEET_SIZES = '8 x 4 ft to 10 x 4 ft';

/** MR / BWP thickness table from the client sheet. */
function gradeTable(thicknesses: number[], item: string): Section {
  return {
    kind: 'table',
    heading: 'Grades, thickness and sizes',
    columns: ['Thickness', 'MR', 'BWP', 'Sizes'],
    rows: thicknesses.map((t) => [`${t} mm`, `${t}mm ${item} MR`, `${t}mm ${item} BWP`, SHEET_SIZES]),
  };
}

const MARINE_VS_COMMERCIAL: Section = {
  kind: 'table',
  heading: 'Marine plywood or commercial plywood?',
  columns: ['', 'Marine plywood', 'Commercial plywood MR', 'Commercial plywood BWP'],
  rows: [
    ['Grade', 'IS 710, BWP resin', 'Moisture-resistant', 'Boiling water-proof'],
    ['Use it in', 'Kitchens, bathrooms, coastal areas and boats', 'Dry interiors', 'Interiors where moisture is likely'],
    ['Choose it when', 'The specification asks for marine plywood to IS 710', 'The area stays dry', 'You want more water resistance than MR'],
    ['Thickness', 'Ask us', '6, 8, 12, 16, 18, 25 mm', '6, 8, 12, 16, 18, 25 mm'],
  ],
};

export const PRODUCT_ANSWERS: Record<string, ProductAnswer> = {
  'decorative-veneer': {
    shortAnswer:
      'Decorative veneer is a thin layer of real wood, used as the visible surface of furniture, walls and doors. Billionply makes decorative veneers to IS 1328 in teak and non-teak woods, as natural or recon veneer, with heights up to 10 ft.',
    sections: [
      {
        kind: 'table',
        heading: 'Teak and non-teak veneers',
        columns: ['', 'Teak veneer', 'Non-teak veneer'],
        rows: [
          ['Wood', 'Teak', 'Oak, walnut, ash, sapele, wenge, sycamore, cherry, ebony and more'],
          ['Look', 'Warm golden-brown, with straight or crown grain', 'From pale sycamore to dark wenge, with straight, crown, burl or figured grain'],
          ['Choose it for', 'A classic Indian look in furniture, doors and panelling', 'A specific colour, or a modern or statement look'],
        ],
      },
      {
        kind: 'table',
        heading: 'Natural and recon veneers',
        columns: ['', 'Natural veneer', 'Recon veneer'],
        rows: [
          ['Made from', 'Real timber, sliced into thin leaves', 'Wood veneer, reassembled and sliced again'],
          ['Grain', 'Different on every sheet', 'Consistent and repeatable'],
          ['Choose it for', 'Character and one-of-a-kind surfaces', 'Large walls and furniture that must match'],
        ],
      },
      {
        kind: 'list',
        heading: 'Veneer finishes and series',
        items: [
          { label: 'Dyed veneers', text: 'real wood veneer coloured to shades such as grey, silver, white and charcoal. Dyed options include koto, ash, oak, lacewood, sucupira and eucalyptus.' },
          { label: 'Smoked veneers', text: 'deeper, darker tones on woods such as oak, eucalyptus, larch, walnut and sapele.' },
          { label: 'Metallic veneers', text: 'wood grain with a metallic sheen, including burl, oak, larch and eucalyptus.' },
          { label: 'Design veneers', text: 'patterned layouts such as V, W and zig-zag.' },
          { label: 'Also in the range', text: 'exotic, open-grain and rustic veneers.' },
        ],
      },
    ],
    faqs: [
      { q: 'What is decorative veneer used for?', a: 'Furniture, wall panelling, doors, and interiors of homes, offices and commercial spaces.' },
      { q: 'What sizes do Billionply decorative veneers come in?', a: 'Various sizes, including a 10 ft height for tall doors and high walls. Ask our team for the size of a specific veneer.' },
      { q: 'Can decorative veneer be polished?', a: 'Yes. It can be polished, stained or coated to suit the design.' },
      { q: 'Which Indian Standard applies to decorative veneer?', a: 'IS 1328 is the Indian Standard for veneered decorative plywood. Billionply decorative veneer is made to IS 1328.' },
      { q: 'Does Billionply make hybrid veneer?', a: 'Billionply makes recon veneer, which is a kind of hybrid veneer. For premium hybrid veneer, visit Woodlark at woodlarkveneer.com.' },
    ],
  },
  'natural-veneer': {
    shortAnswer:
      'Natural veneer is a thin leaf of real timber, sliced from a log and used as a decorative surface. Every sheet has its own grain. Billionply natural veneers come in both teak and non-teak woods.',
    sections: [
      {
        id: 'teak',
        kind: 'list',
        heading: 'Teak and non-teak natural veneers',
        items: [
          { label: 'Teak', text: 'warm golden-brown natural teak. See Teak veneers.', href: '/products/teak-veneer' },
          { label: 'Non-teak', text: 'the woods below.' },
        ],
      },
      {
        id: 'non-teak',
        kind: 'list',
        heading: 'Non-teak woods',
        items: [
          { label: 'Light', text: 'white ash, white oak, sycamore, anegre, knotty pine' },
          { label: 'Medium', text: 'cherry, red oak, red elm, steamed beech, antique oak, lacewood' },
          { label: 'Dark', text: 'American walnut, sapele, santos, sucupira, tineo, wenge, ebony, ziricote' },
          { label: 'Figured', text: 'mappa burl, sapele pommele, flake oak' },
        ],
        note: 'The same wood can look different depending on the cut. Crown cut shows arched, cathedral-like grain. Quarter cut shows straighter, more even lines.',
      },
      {
        kind: 'text',
        heading: 'Where natural veneer is used',
        text: 'Furniture, wall panelling, doors, and feature surfaces in homes, offices and commercial spaces.',
      },
    ],
    faqs: [
      { q: 'Is natural veneer real wood?', a: 'Yes. It is a thin slice of real timber fixed to a board such as plywood.' },
      { q: 'Why do two sheets of natural veneer look different?', a: 'Each comes from a different part of a tree, so grain and colour change naturally. Ask to see the actual sheets when matching matters.' },
      { q: 'What is the difference between crown cut and quarter cut?', a: 'Crown cut shows arched grain. Quarter cut shows straight, parallel grain.' },
    ],
  },
  'teak-veneer': {
    shortAnswer:
      'Teak veneer is a thin layer of teak wood used to give furniture, walls and doors the look of teak. At Billionply, teak veneer belongs to the natural veneer family and is part of the decorative veneer range, made to IS 1328.',
    sections: [
      {
        kind: 'table',
        heading: 'Natural teak or recon teak?',
        columns: ['', 'Natural teak veneer', 'Recon teak veneer'],
        rows: [
          ['Grain', 'Natural variation on every sheet', 'Consistent across sheets'],
          ['Best for', 'Furniture and doors with character', 'Large walls and matching sets'],
          ['Look', 'Warm golden-brown of natural teak', 'Teak looks such as golden, vintage, smoked and Burma teak crown'],
        ],
        note: 'Recon teak names describe the look. They do not mean the sheet is sliced from that type of teak log.',
      },
      { kind: 'text', heading: 'Where teak veneer is used', text: 'Furniture, wall panelling and doors.' },
    ],
    faqs: [
      { q: 'Is teak veneer the same as solid teak?', a: 'No. Solid teak is teak all the way through. Teak veneer is a thin layer of teak on a board such as plywood or block board.' },
      { q: 'Is teak veneer good for doors?', a: 'Yes. It is used as the face of interior doors. Billionply decorative veneers include a 10 ft height option for tall doors.' },
      { q: 'What is the difference between teak and recon teak?', a: 'Teak veneer is sliced from teak. Recon teak is made from reassembled wood veneer to give a uniform teak look.' },
    ],
  },
  'recon-veneer': {
    shortAnswer:
      'Recon veneer, short for reconstituted veneer, is real wood veneer that has been reassembled into a block and sliced again. The result is a consistent, repeatable grain. It is a kind of hybrid veneer.',
    sections: [
      {
        kind: 'list',
        heading: 'Why choose recon veneer',
        items: [
          { text: 'Sheets match, so large walls and long runs look even.' },
          { text: 'The same design can be used across several rooms or pieces of furniture.' },
          { text: 'Woods such as teak, walnut, oak, wenge, ash and mahogany are available as recon looks.' },
        ],
        note: 'Looks in the current range: teak, walnut, oak, wenge, ash, sapele, mahogany, ebony, koto, sycamore, beech and burl. The full list of designs and codes is in the recon veneer catalogue.',
      },
    ],
    faqs: [
      { q: 'Is recon veneer real wood?', a: 'Yes. It is made from real wood veneer, reassembled to control the grain and colour.' },
      { q: 'When should I use recon veneer instead of natural veneer?', a: 'When many sheets need to match, such as reception walls, hotel rooms, offices and modular furniture.' },
      { q: 'Is recon veneer the same as hybrid veneer?', a: 'Recon veneer is a kind of hybrid veneer. Premium hybrid veneer is available from Woodlark at woodlarkveneer.com.' },
    ],
  },
  'marine-plywood': {
    shortAnswer:
      'Marine plywood is plywood made for wet conditions. Billionply marine plywood uses high-quality hardwood bonded with boiling water-proof (BWP) grade resin, and is made to IS 710. It resists water, warping, delamination and fungal attack.',
    sections: [
      MARINE_VS_COMMERCIAL,
      {
        kind: 'text',
        heading: 'Is marine plywood waterproof plywood?',
        text: 'People often search for "waterproof plywood" when they need a board for a kitchen or bathroom. The grade to ask for is BWP, which stands for boiling water-proof. It describes the bond between the layers. Billionply marine plywood uses BWP grade resin and is made to IS 710. Seal all cut edges and fittings as well, because water usually enters through an exposed edge.',
      },
    ],
    faqs: [
      { q: 'What is IS 710?', a: 'IS 710 is the Indian Standard for marine plywood.' },
      { q: 'What does BWP mean?', a: 'Boiling water-proof. It describes the resin used to bond the layers.' },
      { q: 'Is marine plywood good for kitchens?', a: 'Yes. It is made for kitchens, bathrooms and other areas exposed to moisture.' },
      { q: 'Does Billionply marine plywood come in 10 ft?', a: 'Yes. It is available in 10 ft sizes for tall doors and large furniture.' },
    ],
  },
  'commercial-plywood': {
    shortAnswer:
      'Commercial plywood is a multi-purpose plywood for furniture and interiors. Billionply commercial plywood comes in two grades, MR (moisture-resistant) and BWP (boiling water-proof), in six thicknesses from 6 mm to 25 mm, and in sizes from 8 ft x 4 ft to 10 ft x 4 ft.',
    sections: [
      {
        kind: 'table',
        heading: 'MR and BWP commercial plywood',
        columns: ['', 'MR grade', 'BWP grade'],
        rows: [
          ['Stands for', 'Moisture-resistant', 'Boiling water-proof'],
          ['Best for', 'Dry interiors such as bedrooms, living rooms and offices', 'Interiors where moisture is likely'],
          ['Typical jobs', 'Wardrobes, beds, partitions, panelling', 'Cabinets and furniture that need more water resistance'],
        ],
      },
      { ...gradeTable([6, 8, 12, 16, 18, 25], 'Plywood'), heading: 'Thickness and sizes' },
      {
        kind: 'list',
        heading: 'Which thickness should you use?',
        items: [
          { label: '6 and 8 mm', text: 'cabinet backs, drawer bottoms and panelling' },
          { label: '12 mm', text: 'partitions, panelling and lighter furniture parts' },
          { label: '16 and 18 mm', text: 'wardrobes, cabinets, beds and shelves' },
          { label: '25 mm', text: 'table tops and heavy-duty furniture' },
        ],
        note: 'Common practice, as a guide.',
      },
      {
        kind: 'text',
        heading: 'Where commercial plywood is used',
        text: 'Wardrobes and shelves, beds and tables, partitions, wall panelling, office furniture, and as a base for decorative veneer.',
      },
      MARINE_VS_COMMERCIAL,
    ],
    faqs: [
      { q: 'What is commercial plywood?', a: 'A multi-purpose plywood for furniture, partitions and interiors. Billionply makes it in MR and BWP grades.' },
      { q: 'What is the difference between MR and BWP plywood?', a: 'MR means moisture-resistant and suits dry interiors. BWP means boiling water-proof and suits places where moisture is likely.' },
      { q: 'What thicknesses does Billionply commercial plywood come in?', a: '6, 8, 12, 16, 18 and 25 mm, in both MR and BWP grades.' },
      { q: 'What sizes are available?', a: 'From 8 ft x 4 ft to 10 ft x 4 ft.' },
      { q: 'Do you make 18 mm commercial plywood?', a: 'Yes. 18 mm is available in MR and BWP grades, in sizes from 8 ft x 4 ft to 10 ft x 4 ft. We also make 6, 8, 12, 16 and 25 mm.' },
      { q: 'Is BWP commercial plywood the same as marine plywood?', a: 'Not necessarily. Marine plywood is made to IS 710. If your project asks for IS 710, choose Billionply marine plywood.' },
      { q: 'Which thickness is best for a wardrobe?', a: '16 mm or 18 mm is commonly used for wardrobe bodies and shutters, and 6 mm or 8 mm for backs.' },
      { q: 'Can decorative veneer be applied on commercial plywood?', a: 'Yes. Plywood is commonly used as a base for decorative veneer.' },
    ],
  },
  'block-board': {
    shortAnswer:
      'Block board is a board used for furniture, doors, partitions and panelling, where strength and stability matter over longer lengths. Billionply block board is made to IS 1659 and comes in MR and BWP grades, in 16, 19, 22 and 25 mm, with sizes from 8 ft x 4 ft to 10 ft x 4 ft.',
    sections: [gradeTable([16, 19, 22, 25], 'Blockboards')],
    faqs: [
      { q: 'What is block board used for?', a: 'Furniture, doors, partitions and panelling.' },
      { q: 'Which Indian Standard applies to block board?', a: 'IS 1659 is the Indian Standard for block boards.' },
      { q: 'What thicknesses does Billionply block board come in?', a: '16, 19, 22 and 25 mm, in MR and BWP grades.' },
      { q: 'Does block board come in 10 ft?', a: 'Yes. Billionply offers 10 ft sizes, which means fewer joints on long runs.' },
    ],
  },
  'prelam-plywood': {
    shortAnswer:
      'Prelam plywood is plywood with melamine paper pressed on in the factory, so it needs no extra surface finishing. It is used for furniture, partitions, cabinets, wall panels and modular interiors.',
    sections: [],
    faqs: [
      { q: 'What is prelam plywood?', a: 'Plywood with a factory-pressed melamine surface.' },
      { q: 'Does prelam plywood need laminate or polish?', a: 'No. The surface comes ready finished.' },
      { q: 'What is the difference between prelam plywood and veneer?', a: 'Prelam has a printed or coloured melamine surface. Veneer is a layer of real wood.' },
    ],
  },
  'flexible-plywood': {
    shortAnswer:
      'Flexible plywood, also called bendy ply or flexi-ply, is made from thin veneer layers with the grain running parallel, so it bends without cracking. It is used for curved furniture, architectural elements, shopfitting, boat building and set design.',
    sections: [],
    faqs: [
      { q: 'What is flexible plywood used for?', a: 'Curved furniture, curved architectural elements, shopfitting, boat building and stage sets.' },
      { q: 'Why does flexible plywood bend?', a: 'Its thin veneer layers are glued with the grain running parallel.' },
    ],
  },
  'flush-door': {
    shortAnswer:
      'A flush door is a door with a flat, smooth face on both sides. Billionply flush doors have a solid core for strength and sound insulation, resist warping, cracking and swelling, and are ready for paint or polish. They come in MR and BWP grades, in 30, 32 and 35 mm, with sizes from 8 ft x 4 ft to 10 ft x 4 ft.',
    sections: [
      gradeTable([30, 32, 35], 'Flushdoor'),
      {
        kind: 'text',
        heading: 'Where flush doors are used',
        text: 'Bedrooms, offices, commercial spaces and large 10 ft door frames.',
      },
    ],
    faqs: [
      { q: 'What is a flush door?', a: 'A door with a flat, smooth surface and no raised panels.' },
      { q: 'Are Billionply flush doors solid core?', a: 'Yes. The solid core gives sound insulation and a sturdy feel.' },
      { q: 'Can a flush door be painted, polished or veneered?', a: 'Billionply flush doors have a smooth face that is ready for paint or polish. Decorative veneer is also used as a face for doors.' },
      { q: 'What sizes are available?', a: 'From 8 ft x 4 ft to 10 ft x 4 ft, in 30, 32 and 35 mm.' },
    ],
  },
};

/**
 * The four pages added for the target keywords. Not in `products` (which
 * feeds the cards and "Often specified with"); commercial plywood gets its
 * own /compare column from `COMMERCIAL_COMPARE`. The three veneers are
 * ranges of Decorative Veneer.
 */
export interface RangePage {
  slug: string;
  name: string;
  /** Existing photo of THIS product only; none for commercial plywood. */
  image: string | null;
  imageAlt: string | null;
  /**
   * A neutral photo for the page hero when the product has none of its own
   * (never captioned or described as this product, not used in Product
   * schema or on cards).
   */
  heroFallback?: { src: string; alt: string };
  /**
   * A drawn graphic (never a photo) for range cards when the product has no
   * photo of its own. Cards only: not the hero, not Product schema.
   */
  cardGraphic?: { src: string; alt: string };
  eyebrow?: string;
  intro?: string;
  cardLine: string;
  /** Parent for the breadcrumb trail. */
  parent?: { name: string; path: string };
  catalogue?: string;
}

export const RANGE_PAGES: RangePage[] = [
  {
    slug: 'natural-veneer',
    name: 'Natural Veneers',
    image: '/images/veneers/natural.jpg',
    imageAlt: 'Billionply natural veneer swatch showing real timber grain',
    cardLine: 'Real timber, sliced thin: every sheet has its own grain.',
    parent: { name: 'Decorative Veneer', path: '/products/decorative-veneer' },
    catalogue: 'natural',
  },
  {
    slug: 'teak-veneer',
    name: 'Teak Veneers',
    image: '/images/veneers/teak.jpg',
    imageAlt: 'Billionply teak veneer swatch with warm golden-brown grain',
    cardLine: 'The warm, golden grain of teak for furniture, walls and doors.',
    parent: { name: 'Decorative Veneer', path: '/products/decorative-veneer' },
  },
  {
    slug: 'recon-veneer',
    name: 'Recon Veneers',
    image: '/images/veneers/recon.jpg',
    imageAlt: 'Billionply recon veneer swatch with a consistent, repeatable grain',
    cardLine: 'A consistent, repeatable grain for large walls that must match.',
    parent: { name: 'Decorative Veneer', path: '/products/decorative-veneer' },
    catalogue: 'recon',
  },
  {
    slug: 'commercial-plywood',
    name: 'Commercial Plywood',
    image: null,
    imageAlt: null,
    cardGraphic: {
      src: '/images/products/commercial-plywood-sheets.svg',
      alt: 'Drawing of six stacked plywood sheets: 6, 8, 12, 16, 18 and 25 mm',
    },
    heroFallback: { src: '/images/factory/factory-3.jpg', alt: 'Rows of plywood stock in the Billionply warehouse' },
    eyebrow: 'New in the Billionply range',
    intro:
      'Commercial plywood is the board behind wardrobes, beds, partitions and panelling. Choose MR for dry rooms and BWP where moisture is likely, then pick the thickness for the job.',
    cardLine: 'MR and BWP grades, 6 to 25 mm, for furniture and interiors.',
  },
];

/** Commercial plywood's /compare column (client sheet; no IS number given). */
export const COMMERCIAL_COMPARE = {
  slug: 'commercial-plywood',
  short: 'Commercial Plywood',
  grades: 'MR, BWP',
  thickness: '6, 8, 12, 16, 18, 25 mm',
  sizes: SHEET_SIZES,
  uses: 'Furniture, wardrobes, partitions, panelling',
  water: 'MR: moisture-resistant. BWP: boiling water-proof',
  standard: null,
};

export function getRangePage(slug: string): RangePage | undefined {
  return RANGE_PAGES.find((r) => r.slug === slug);
}

/** Home page copy (section 2). */
export const HOME = {
  eyebrow: 'Plywood and veneer manufacturer since 1997',
  text: 'From natural, teak and recon veneers to marine and commercial plywood, block board, prelam, flexible plywood and flush doors, Billionply has the surface and the board for your project. Choose from 400+ veneer species, with 10 ft sizes in selected products, and get help from a team with three generations of wood expertise.',
  categoryLinks: [
    { label: 'Decorative Veneers', href: '/products/decorative-veneer' },
    { label: 'Teak Veneers', href: '/products/teak-veneer' },
    { label: 'Recon Veneers', href: '/products/recon-veneer' },
    { label: 'Marine Plywood', href: '/products/marine-plywood' },
    { label: 'Commercial Plywood', href: '/products/commercial-plywood' },
    { label: 'Block Board', href: '/products/block-board' },
    { label: 'Prelam Plywood', href: '/products/prelam-plywood' },
    { label: 'Flexible Plywood', href: '/products/flexible-plywood' },
    { label: 'Flush Doors', href: '/products/flush-door' },
  ],
  trustLine: ['400+ veneer species', '1000+ dealers across India', '500+ completed projects', 'IS 1328, IS 710 and IS 1659'],
  answerHeading: 'What does Billionply make?',
  answer:
    'Billionply is a plywood, veneer and flush door manufacturer based in Bahadurgarh, Haryana, next to Delhi. The range covers teak and non-teak natural veneers, recon veneers, marine plywood (IS 710), commercial plywood, block board (IS 1659), prelam plywood, flexible plywood and flush doors for homes, offices and commercial spaces. Billionply is a brand of Jai Shiv Plywood Pvt. Ltd. and works with 1000+ dealers across India.',
  rangeHeading: 'One range for surfaces, boards and doors',
  expertiseHeading: 'Expertise in every layer',
  /** Brand line (on the client's logo) and its supporting line (new; needs the client's OK). */
  brandLine: 'Infusing nature into interiors',
  brandSupport: 'Real wood for the surface. Strong boards for everything behind it.',
  expertise:
    'Billionply brings together species selection, pressing, sanding and finishing. 4 Quad Press technology adds strength, Italian sanders give a smooth surface, and products meet E1 grade with termite and borer protection. The company is ISO 9001:2015 certified. Behind it is a family business that has worked with plywood and veneer since 1997, now in its third generation.',
  faqs: [
    { q: 'What products does Billionply make?', a: 'Decorative veneers (natural, teak, non-teak and recon), marine plywood, commercial plywood, block board, prelam plywood, flexible plywood and flush doors.' },
    { q: 'What is the difference between teak and non-teak veneer?', a: 'Teak veneer is sliced from teak and has warm golden-brown tones. Non-teak veneer is sliced from other woods, such as oak, walnut, ash, sapele or wenge, and gives a wider choice of colour and grain.' },
    { q: 'Which plywood is best for a kitchen or bathroom?', a: 'Marine plywood. Billionply marine plywood is bonded with boiling water-proof (BWP) resin and made to IS 710, so it suits kitchens, bathrooms and coastal areas.' },
    { q: 'What is the difference between marine and commercial plywood?', a: 'Billionply marine plywood is made to IS 710 for places with water and constant moisture. Commercial plywood is the everyday choice for furniture and interiors, and comes in MR (moisture-resistant) and BWP (boiling water-proof) grades.' },
    { q: 'Should I choose natural veneer or recon veneer?', a: 'Choose natural veneer when you want a grain that is different on every sheet. Choose recon veneer when many sheets need to match.' },
    { q: 'Where is Billionply based?', a: 'At Village Rohad, Bahadurgarh, Haryana, on the Delhi-Rohtak Road, next to Delhi.' },
    { q: 'Where can I buy Billionply products in India?', a: "Through Billionply's network of 1000+ dealers. Message us on WhatsApp or send an enquiry, and our team will connect you with a dealer." },
  ] as Faq[],
};

export interface RangeGroup {
  title: string;
  text: string;
  slugs: string[];
  /** Show the Woodlark hybrid veneer card in this group. */
  woodlark?: boolean;
}

/** Home range groups, in marketing's order. */
export const RANGE_GROUPS: RangeGroup[] = [
  {
    title: 'Veneers for the surface',
    text: 'Decorative veneers to IS 1328, with natural veneers in teak and non-teak woods. Choose natural veneer for one-of-a-kind grain or recon veneer for a grain that repeats across a large wall.',
    slugs: ['decorative-veneer', 'natural-veneer', 'teak-veneer', 'recon-veneer'],
  },
  {
    title: 'Plywood and boards for the structure',
    text: 'Marine plywood for wet areas, commercial plywood in MR and BWP grades from 6 to 25 mm, block board for long panels, prelam for a ready finish, and flexible plywood for curves.',
    slugs: ['marine-plywood', 'commercial-plywood', 'block-board', 'prelam-plywood', 'flexible-plywood'],
  },
  {
    title: 'Billionply Doors',
    text: 'Solid-core flush doors in MR and BWP grades, with a smooth face ready for paint or polish, up to 10 ft.',
    slugs: ['flush-door'],
  },
];

/**
 * /products follows the client's product hierarchy (sheet of 25 Nov 2026).
 * Marine, prelam and flexible plywood are not in that sheet; the user
 * confirmed they stay, so they close the page as "More plywood".
 */
export const PRODUCT_HIERARCHY: RangeGroup[] = [
  {
    title: 'Decorative Veneer',
    text: 'Natural Veneer in teak and non-teak woods, Teak Veneer, Recon Veneer, and Hybrid Veneer by Woodlark.',
    slugs: ['decorative-veneer', 'natural-veneer', 'teak-veneer', 'recon-veneer'],
    woodlark: true,
  },
  {
    title: 'Commercial Plywood',
    text: 'MR and BWP grades, 6, 8, 12, 16, 18 and 25 mm, from 8 x 4 ft to 10 x 4 ft.',
    slugs: ['commercial-plywood'],
  },
  {
    title: 'Block Boards',
    text: 'MR and BWP grades, 16, 19, 22 and 25 mm, from 8 x 4 ft to 10 x 4 ft.',
    slugs: ['block-board'],
  },
  {
    title: 'Billionply Doors',
    text: 'Flush doors in MR and BWP grades, 30, 32 and 35 mm, from 8 x 4 ft to 10 x 4 ft.',
    slugs: ['flush-door'],
  },
  {
    title: 'More plywood',
    text: 'Marine plywood to IS 710 for wet areas, prelam plywood for a ready finish, and flexible plywood for curves.',
    slugs: ['marine-plywood', 'prelam-plywood', 'flexible-plywood'],
  },
];

/** Product guide: direct answers (section 4). */
export const GUIDE_ANSWERS: { where: string; use: string; links: string[] }[] = [
  { where: 'Kitchen and bathroom', use: 'Marine plywood', links: ['marine-plywood'] },
  { where: 'Wardrobe or bedroom furniture', use: 'Commercial plywood (MR) or block board', links: ['commercial-plywood', 'block-board'] },
  { where: 'Furniture where moisture is likely', use: 'Commercial plywood (BWP)', links: ['commercial-plywood'] },
  { where: 'Long shutters and shelves', use: 'Block board', links: ['block-board'] },
  { where: 'Modular cabinets with a ready finish', use: 'Prelam plywood', links: ['prelam-plywood'] },
  { where: 'Curved walls and furniture', use: 'Flexible plywood', links: ['flexible-plywood'] },
  { where: 'Feature wall with one-of-a-kind grain', use: 'Natural or teak veneer', links: ['natural-veneer', 'teak-veneer'] },
  { where: 'Large wall with matching grain', use: 'Recon veneer', links: ['recon-veneer'] },
  { where: 'Interior doors', use: 'Flush doors', links: ['flush-door'] },
];

/** Certifications page opening (section 6). Names only, no numbers. */
export const CERTIFICATIONS_OPENING =
  'Billionply is ISO 9001:2015 certified, and makes products to Indian Standards: IS 1328 for decorative veneer, IS 710 for marine plywood and IS 1659 for block board.';

/** About page opening (section 5). */
export const ABOUT_OPENING =
  'Billionply makes decorative veneers, plywood, block board and flush doors for homes, offices and commercial spaces. Our work covers teak and non-teak veneers, recon veneers, marine and commercial plywood, prelam and flexible plywood. Three generations of the Chhabra family have built this expertise, in the industry since 1997.';

/** Manufacturer and location wording (requester comment of 21 Dec 2026, part A). */
export const ABOUT_LOCATION = {
  heading: 'A plywood and veneer manufacturer in Haryana',
  text: 'Billionply makes its products under Jai Shiv Plywood Pvt. Ltd. in Bahadurgarh, Haryana, on the Delhi-Rohtak Road. Being next to Delhi puts us close to the architects, interior designers, contractors and dealers of Delhi NCR, while our dealer network reaches customers across India.',
};

export const CONTACT_LOCATION = {
  heading: 'Visit or call us near Delhi',
  text: 'Our address is 32 K.M. Stone, Delhi-Rohtak Road, Village Rohad, Bahadurgarh, Haryana 124507. Planning to visit from Delhi, Gurugram, Rohtak or elsewhere in NCR? Please call +91 83444 44635 before you come, so our team can plan for your visit.',
  phone: '+91 83444 44635',
};
