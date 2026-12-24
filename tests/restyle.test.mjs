// Issue 100, 24 Dec 2026: full-screen home hero, supplied visualisations,
// and the "AI-template look" removed site-wide. These guard the rules.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { HERO_SLIDES, PRODUCT_VIZ, VENEERS_IN_USE, VIZ, VIZ_WIDTHS, vizSrc } from '../src/data/viz.ts';

function walk(dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = `${dir}/${f}`;
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|css)$/.test(f)) out.push(p);
  }
  return out;
}
const SRC = walk('src').filter((f) => !f.includes('/components/store/'));
const read = (f) => readFileSync(f, 'utf8');

test('home hero: five slides in the approved order, with the approved headlines', () => {
  assert.deepEqual(HERO_SLIDES.map((s) => s.image), [
    'veneer-dark-lobby',
    'marine-monsoon-verandah',
    'flush-door-hallway',
    'commercial-warehouse-stacks',
    'veneer-curved-reception',
  ]);
  assert.deepEqual(HERO_SLIDES.map((s) => s.headline), [
    'Infusing nature into interiors',
    'Built for water. Made to IS 710.',
    'Solid to the core.',
    'Strong boards behind every room.',
    'Every leaf, its own grain.',
  ]);
  assert.deepEqual(HERO_SLIDES.map((s) => s.links.map((l) => l.href)), [
    ['/products/decorative-veneer', '/sample-request'],
    ['/products/marine-plywood', '/contact'],
    ['/products/flush-door', '/sample-request'],
    ['/products/commercial-plywood', '/contact'],
    ['/compare', '/catalogues'],
  ]);
});

test('home hero: slide 1 label is the page h1, and it is the only h1', () => {
  const seo = read('src/data/seo-content.ts');
  assert.ok(seo.includes(`h1: '${HERO_SLIDES[0].label}'`), 'slide 1 label must equal the home h1 copy');
  const hero = read('src/components/custom/HomeHero.tsx');
  assert.equal(hero.match(/<h1/g).length, 1);
  assert.match(hero, /n === 0 \? <h1/);
  assert.doesNotMatch(read('src/app/page.tsx'), /<h1/);
});

test('home hero: auto-play respects reduced motion and stops on interaction', () => {
  const hero = read('src/components/custom/HomeHero.tsx');
  assert.match(hero, /prefers-reduced-motion: reduce/);
  assert.match(hero, /onClickCapture/);
  assert.match(hero, /onKeyDownCapture/);
  assert.match(hero, /onTouchEnd/);
  assert.match(hero, /INTERVAL_MS = 7000/);
});

test('the copy that left the old hero is in the strip under it', () => {
  const home = read('src/components/custom/Home.tsx');
  for (const k of ['HOME.text', 'HOME.categoryLinks', 'HOME.trustLine', 'HOME.eyebrow']) assert.ok(home.includes(k), k);
  assert.match(read('src/app/page.tsx'), /<HomeHero \/>\s*<HeroStrip \/>/);
});

test('every visualisation has all its files and an alt that says it is a visualisation', () => {
  for (const [name, alt] of Object.entries(VIZ)) {
    assert.match(alt, /^Visualisation of /, name);
    assert.ok(existsSync(`assets-src/viz/${name}.webp`), `source for ${name}`);
    for (const w of VIZ_WIDTHS) for (const f of ['avif', 'webp']) assert.ok(existsSync(`public${vizSrc(name, w, f)}`), `${name} ${w} ${f}`);
  }
});

test('visualisations go where the brief put them', () => {
  assert.deepEqual(PRODUCT_VIZ, {
    'decorative-veneer': { hero: 'veneer-curved-reception' },
    'marine-plywood': { hero: 'marine-monsoon-verandah', card: 'marine-monsoon-verandah' },
    'flush-door': { hero: 'flush-door-hallway', card: 'flush-door-hallway' },
    'commercial-plywood': { hero: 'commercial-wardrobe-carcass', card: 'commercial-warehouse-stacks' },
  });
  assert.deepEqual(VENEERS_IN_USE, ['veneer-walk-in-wardrobe', 'veneer-burl-bedroom', 'veneer-pattern-lounge', 'veneer-dark-lobby']);
});

test('visualisations are only drawn through <Viz> or the home hero, never on Projects or in schema', () => {
  for (const f of SRC) {
    const s = read(f);
    if (/images\/viz\//.test(s)) assert.match(f, /data\/viz\.ts$/, `${f} builds a viz path by hand`);
  }
  for (const f of ['src/app/projects/page.tsx', 'src/lib/schema.ts']) assert.doesNotMatch(read(f), /viz|Viz/, f);
  assert.match(read('src/components/custom/Viz.tsx'), /VIZ_NOTE/);
  assert.match(read('src/components/custom/HomeHero.tsx'), /VIZ_NOTE/);
});

test('no species or veneer design is named on a visualisation', () => {
  for (const alt of Object.values(VIZ)) assert.doesNotMatch(alt, /teak|walnut|oak|ash|sapele|wenge|burl\b|recon/i, alt);
});

test('stock mood photos are gone', () => {
  assert.ok(!existsSync('public/images/mood'));
  for (const f of SRC) assert.doesNotMatch(read(f), /images\/mood\//, f);
});

test('template look stays out: no eyebrow labels, entrance fades, numbering, pills or glows', () => {
  const css = read('src/app/globals.css');
  assert.doesNotMatch(css, /\.eyebrow|scroll-progress|data-fx|heroIn|radial-gradient|grain|#F8F5EF|#B07A45/);
  for (const f of SRC.filter((f) => f.endsWith('.tsx'))) {
    const s = read(f);
    assert.doesNotMatch(s, /className="[^"]*\b(eyebrow|reveal)\b/, `${f}: eyebrow/reveal class`);
    assert.doesNotMatch(s, /data-fx=|padStart\(2, '0'\)|tracking-\[0\.\d+em\]|\buppercase\b/, `${f}: template device`);
    assert.doesNotMatch(s, /ArrowRight className|ArrowUpRight|<Quote\b/, `${f}: decorative icon`);
  }
  assert.match(css, /--brand-bg: #FFFFFF/);
  assert.match(css, /--brand-accent: var\(--brand-primary\)/);
  assert.match(read('src/lib/fonts.ts'), /source-serif-4\.woff2[\s\S]*libre-franklin\.woff2/);
});

test('flush door heading fix', () => {
  const s = read('src/app/products/flush-door/page.tsx');
  assert.match(s, /Where flush doors are used/);
  assert.doesNotMatch(s, /Where flush door is used/);
});
