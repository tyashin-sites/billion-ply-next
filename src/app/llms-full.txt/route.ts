import { llmsFullTxt } from '@/lib/llms';
import { getBlogGuides } from '@/lib/blog-guides';

/** /llms-full.txt — every short answer and FAQ on the site, as plain text. */
// ISR, not force-static: the blog guides come from the Tyashin blog API, so a
// newly published post appears here within 5 minutes with no rebuild.
export const revalidate = 300;

export async function GET() {
  return new Response(llmsFullTxt(await getBlogGuides()), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' },
  });
}
