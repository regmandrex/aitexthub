import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/invisible-watermarks-in-chatgpt-text";
const headline = "Invisible Characters in ChatGPT Text: Inspect the String Before Editing";
const description = "Use a constructed zero-width-space sample to distinguish a character finding from an unsupported claim about text provenance.";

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
        <h2>Make a controlled sample</h2>
        <p>A useful inspection starts with a string whose contents you know. The example below inserts U+200B between two visible words and counts occurrences. It demonstrates a character property without assuming anything about a model&apos;s output.</p>
        <p>For a real draft, preserve the original and inspect the exact passage with the problem. Record which application it was copied from and where the unwanted behavior appears.</p>
        <pre data-example="javascript"><code>{"const text = \"north\\u200Bsouth\";\nconsole.assert(Array.from(text).filter(ch => ch === \"\\u200B\").length === 1);\nconsole.log(text.replace(/\\u200B/g, \"\"));"}</code></pre>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Read the site&apos;s report accurately</h2>
        <p>The Invisible Character Detector recognizes a fixed list of supported characters. It reports counts and creates a view where matches are replaced with visible marker tokens. That marked view is for inspection.</p>
        <p>A zero result means that the supported set had no matches. It is not a complete Unicode validity test, and the marked output should not be pasted as a final edited document unless those marker strings are intended.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Decide what to preserve</h2>
        <p>Character functions depend on context. Some influence line breaking, shaping, direction, or emoji presentation. A character that is unwanted in one English identifier may be meaningful elsewhere.</p>
        <p>Check the surrounding text and the destination format. Apply a targeted replacement to a copy, then compare the result. Avoid turning all non-ASCII characters into ordinary letters or spaces.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Write a bounded conclusion</h2>
        <p>A supported code point is either found in the supplied string or it is not. That result does not establish why it appeared or which person or product authored the text.</p>
        <p>Use the scan to answer a concrete editing question, such as why an exact search fails. Record the observed before-and-after behavior rather than calling the string a verified AI watermark.</p>
      </section>
      <p className="mt-6">Reproduce the selected-character inspection with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> using a sample whose code points you know.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/invisible-characters-in-chatgpt-text">Invisible Characters in ChatGPT Text: A Practical Character Inventory</Link></li>
          <li><Link href="/blog/how-to-see-chatgpt-watermarks">How to See Hidden Characters in Text Copied from ChatGPT</Link></li>
        </ul>
      </nav>
    </article>
  );
}

