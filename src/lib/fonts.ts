import localFont from 'next/font/local';

// Type stack (docs/DESIGN-SPEC.md), SELF-HOSTED via next/font/local so the CI
// build never depends on a network fetch to Google Fonts.
//   Headings: Source Serif 4, Medium (the file holds this one weight)
//   Text:     Libre Franklin (variable weight)

export const headingFont = localFont({
  src: [{ path: '../fonts/source-serif-4.woff2', weight: '500', style: 'normal' }],
  variable: '--font-heading',
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});

export const bodyFont = localFont({
  src: [{ path: '../fonts/libre-franklin.woff2', weight: '400 700', style: 'normal' }],
  variable: '--font-body',
  display: 'swap',
  fallback: ['Arial', 'sans-serif'],
});
