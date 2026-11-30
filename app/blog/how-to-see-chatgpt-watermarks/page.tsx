import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-see-chatgpt-watermarks";
const headline = "How to See Hidden Characters in Text Copied from ChatGPT";
const description = "Inspect known code points using a marked character view or a small script, then evaluate each match in context.";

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
        <h2>Use a known example</h2>
        <p>The code below constructs a string containing U+200B and prints each code point with its position in the sequence. You can reproduce it in a JavaScript console without submitting a document to a service.</p>
        <p>Positions here count iterated Unicode code points. Some editors and APIs use UTF-16 code units instead, so position numbers can differ when characters outside the basic plane are present.</p>
        <pre data-example="javascript"><code>{"const text = \"map\\u200Bpin\";\nconsole.log(Array.from(text, (ch, index) => ({\n  index,\n  codePoint: \"U+\" + ch.codePointAt(0).toString(16).toUpperCase()\n})));\nconsole.assert(Array.from(text).length === 7);"}</code></pre>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Read a marked inspection view</h2>
        <p>The site&apos;s Invisible Character Detector replaces supported matches with visible tokens such as [ZWSP]. Use that result to locate the issue in the original string.</p>
        <p>Keep the marked view separate from the final document. Copying the marker text into a publication changes the document to include those visible labels.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Inspect the match in context</h2>
        <p>Ask whether the character provides a meaningful break, join, direction, or separation. Read the surrounding word and compare the passage in the destination editor.</p>
        <p>For a narrowly identified unwanted U+200B, an exact replacement can be appropriate. For unfamiliar scripts, names, emoji, or identifiers, preserve the source and seek format-specific guidance before changing it.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>State what the check established</h2>
        <p>A scan can show which supported characters appeared in the sample. Its coverage depends on the implementation and the pattern used.</p>
        <p>It cannot reveal the original account or validate every possible watermark. Keep your conclusion specific enough that another person can reproduce it from the same string.</p>
      </section>
      <p className="mt-6">Compare your code-point findings with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> and note the limits of its fixed character list.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/invisible-characters-in-chatgpt-text">Invisible Characters in ChatGPT Text: A Practical Character Inventory</Link></li>
          <li><Link href="/blog/invisible-watermarks-in-chatgpt-text">Invisible Characters in ChatGPT Text: Inspect the String Before Editing</Link></li>
        </ul>
      </nav>
    </article>
  );
}

