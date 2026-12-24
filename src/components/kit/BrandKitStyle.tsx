import { brandKitCss, getBrandKit } from '@/lib/brand-kit';

/**
 * Lays the customer's brand-kit PRIMARY colour over the site palette.
 *
 * Only primary and its contrast are taken (issue 100, 24 Dec 2026: the user
 * asked for white and light grey grounds with Billionply green as the only
 * accent). The kit's background, text and accent are deliberately not
 * applied: the kit still holds the earlier cream and oak values, and they
 * would undo the design. Change the green in the Tyashin brand kit and it
 * still reaches every page.
 */
export async function BrandKitStyle() {
  const kit = await getBrandKit();
  const { primary, primaryContrast } = kit.colors;
  const css = brandKitCss({ ...kit, colors: { primary, primaryContrast } });
  if (!css) return null;
  return <style data-tyashin-brand-kit-override dangerouslySetInnerHTML={{ __html: css }} />;
}
