import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/chatgpt-watermark-remover-mobile";
const headline = "Inspect Hidden Characters on a Phone Before Cleaning Text";
const description = "Use a supported-character report on mobile, preserve the original passage, and distinguish an inspection copy from a final cleaned result.";

export function generateMetadata() {
  return buildArticleMeta({ title: headline, description, urlPath });
}

export default function ArticlePage() {
  return (
    <article className="prose prose-slate mx-auto max-w-3xl">
      <JsonLd data={blogPostingSchema({ headline, description, urlPath, dateModified: '2026-11-30' })} />
      <h1>{headline}</h1>
      <p>{description}</p>
      <section className="mt-8 space-y-4">
        <h2>Choose inspection when the problem is unclear</h2>
        <p>If a copied word looks normal but will not match a search, inspect the affected passage before changing it. On a phone, keep the sample short enough to compare without losing your place.</p>
        <p>Save the original elsewhere before using another copy action. The phone clipboard is a temporary handoff, not a version-history system.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Construct a known sample</h2>
        <p>A useful test contains one known U+200B between two visible word parts. The site&apos;s supported-character inspector reports a zero-width-space match and renders a visible marker token in its inspection copy.</p>
        <p>A marker such as [ZWSP] helps you find the position. It is extra visible text in the marked output and should not be mistaken for a final cleaned document.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Choose a bounded edit</h2>
        <p>If you confirm that U+200B is unwanted at that position, use a targeted removal operation on a copy. Decide whether deletion or replacement with an ordinary space preserves the intended wording.</p>
        <p>Avoid removing every invisible character from unfamiliar scripts or emoji. Similar-looking text can encode meaningful distinctions that the small screen does not make obvious.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Verify the handoff</h2>
        <p>Paste the final result into a new destination draft. Check the first and last words, paragraph boundaries, and the exact word that prompted the investigation.</p>
        <p>A successful mobile character inspection verifies a supported match in the supplied string. It does not identify the originating AI model or predict a detector score.</p>
      </section>
      <p className="mt-6">The <Link href="/invisible-character-detector">Invisible Character Detector</Link> can mark selected characters in a mobile browser. Review the annotations before preparing a separate cleaned copy.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-see-chatgpt-watermarks">How to See Hidden Characters in Text Copied from ChatGPT</Link></li>
          <li><Link href="/blog/how-to-clean-chatgpt-text-on-android">Clean ChatGPT Text on Android: A Small-Sample Clipboard Workflow</Link></li>
        </ul>
      </nav>
    </article>
  );
}


