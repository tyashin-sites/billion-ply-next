import { siteConfig } from '@/config/site';
import { getBrandKit, lightLogo } from '@/lib/brand-kit';

/** White logo for dark grounds (extracted from the client's Recon catalogue cover). */
export const LOGO_ON_DARK = '/images/logo-white.png';

/**
 * The header's brand mark. Brand-kit logo first (changes in the Tyashin admin
 * appear without a rebuild); the name set as a wordmark is the fallback.
 * A second, white logo is rendered for the transparent header over the home
 * hero; CSS shows one or the other (globals.css, "Header over the home hero").
 */
export async function BrandMark() {
  const kit = await getBrandKit();
  const logo = lightLogo(kit);
  return (
    <>
      {logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logo}
          alt={siteConfig.name}
          className="brand-logo logo-on-light block h-9 w-auto max-w-[11rem] object-contain sm:h-10"
          decoding="async"
        />
      ) : (
        <span className="brand-wordmark logo-on-light">{siteConfig.name}</span>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={LOGO_ON_DARK}
        alt={siteConfig.name}
        width={958}
        height={344}
        className="brand-logo logo-on-dark h-9 w-auto max-w-[11rem] object-contain sm:h-10"
        decoding="async"
      />
    </>
  );
}
