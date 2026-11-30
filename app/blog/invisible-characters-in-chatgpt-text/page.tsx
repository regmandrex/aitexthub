import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/invisible-characters-in-chatgpt-text";
const headline = "Invisible Characters in ChatGPT Text: A Practical Character Inventory";
const description = "Identify common format characters by code point and choose a context-sensitive response to each match.";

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
        <h2>Classify a finding before changing it</h2>
        <p>An inspector&apos;s label is a starting point. Look up the exact code point and examine its position in the string. Similar-looking spaces can have different functions, and an invisible format character is not necessarily erroneous.</p>
        <p>Use the inventory below as a short reference for inspection. It does not claim that every copied ChatGPT response contains these characters or that their presence identifies a model.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Spaces and line-break controls</h2>
        <p>U+00A0 is a non-breaking space. U+200B is a zero-width space associated with a possible line break. A soft hyphen, U+00AD, can affect hyphenation. Check the destination editor&apos;s treatment before deciding to replace or remove them.</p>
        <p>For a constructed measurement such as a number followed by its unit, preserving a non-breaking space may be intentional. For an unwanted code point inside an exact-match identifier, a targeted correction may be appropriate.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Joiners, direction, and encoding</h2>
        <p>U+200C and U+200D are joining controls with meaningful uses. Direction marks also deserve context-sensitive handling. Do not delete them wholesale from multilingual passages or emoji sequences.</p>
        <p>U+FEFF can serve as a byte-order mark at the start of encoded text. Its role and the receiving application&apos;s expectations matter when moving between a file and a pasted string.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep an inspection record</h2>
        <p>Record the sample, the code point, why it is unwanted in that location, and the transformation you applied. Compare the result in the application where the issue occurred.</p>
        <p>The local inspector recognizes a defined set and creates marked output. A clean result only speaks to the checks performed. Keep the original data and avoid converting unfamiliar characters to ASCII as a universal policy.</p>
      </section>
      <p className="mt-6">Use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> to compare selected characters with this inventory and review their purpose in context.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
          <li><a href="https://www.unicode.org/faq/utf_bom.html" rel="nofollow">Unicode byte-order mark FAQ</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-see-chatgpt-watermarks">How to See Hidden Characters in Text Copied from ChatGPT</Link></li>
          <li><Link href="/blog/the-science-of-invisible-spaces-in-ai-text">The Science of Invisible Spaces: Characters, Boundaries, and Equivalence</Link></li>
        </ul>
      </nav>
    </article>
  );
}

