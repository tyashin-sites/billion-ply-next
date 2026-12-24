import { siteConfig } from '@/config/site';

/**
 * Words and settings of the site's own blog pages (issue 100). Posts are
 * written and published in Tyashin admin; nothing here is a post.
 */
export const BLOG = {
  path: '/blog',
  rssPath: '/blog/rss.xml',
  /** Same title, description and heading the blog had on Tyashin's shared page. */
  title: 'Blog: Articles, Guides and News | Billionply',
  description: 'How-to guides, product news and articles from Billionply, newest first.',
  h1: 'Billionply Blog',
  lead: 'Stories, guides and updates from Billionply.',
} as const;

/**
 * This site's own hosts. A post image or link saved with one of them in front
 * is served from whichever host the visitor is on.
 */
export const OWN_HOSTS = [
  siteConfig.domain,
  siteConfig.domain.replace(/^www\./, ''),
  'varun-website-mwnwnuc6.sites.tyashin.com',
];

/**
 * The email sign-up. The form posts to Tyashin's own sign-up address, which
 * keeps the list, sends the confirmation email (double opt-in) and puts an
 * unsubscribe link in every email. The wording below is word for word what
 * Tyashin's shared blog page showed for this site. If the sign-up wording is
 * changed in Tyashin admin (Blog settings), change it here as well.
 */
export const SUBSCRIBE = {
  action: '/_tyashin/blog/subscribe',
  heading: 'Get new articles by email',
  promise: 'New articles in your inbox. No spam, unsubscribe at any time.',
  button: 'Subscribe',
  consent: `By subscribing you consent to receive emails from ${siteConfig.name} (${siteConfig.domain}). You can withdraw your consent at any time with the unsubscribe link in every email.`,
} as const;
