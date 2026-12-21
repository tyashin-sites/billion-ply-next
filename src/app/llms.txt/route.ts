import { llmsTxt } from '@/lib/llms';
import { getBlogGuides } from '@/lib/blog-guides';

/** /llms.txt — a plain, factual summary for AI answer engines. Facts only. */
// ISR, not force-static: the blog guides come from the Tyashin blog API, so a
// newly published post appears here within 5 minutes with no rebuild.
export const revalidate = 300;

export async function GET() {
  return new Response(llmsTxt(await getBlogGuides()), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=300' },
  });
}
