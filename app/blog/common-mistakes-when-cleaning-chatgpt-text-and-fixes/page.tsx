import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/common-mistakes-when-cleaning-chatgpt-text-and-fixes";
const headline = "Common ChatGPT Cleanup Mistakes and How to Recover";
const description = "Recover from joined paragraphs, altered punctuation, damaged code, and lost links using the original draft and a narrower repair.";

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
        <h2>Mistake 1 — collapsing every whitespace character</h2>
        <p>A broad rule can join paragraphs and remove meaningful boundaries. Start recovery from the unchanged source, rather than trying to infer where deleted line breaks belonged. Apply a horizontal-space rule only to the prose that needs it.</p>
        <p>Constructed example — &apos;First paragraph&apos; followed by two line breaks and &apos;Second paragraph&apos; should retain its paragraph boundary when the task is only to collapse repeated spaces. Include this case in the acceptance sample.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Mistake 2 — replacing punctuation without checking meaning</h2>
        <p>A general cleaner may straighten quotes or change dashes. This site&apos;s current dash option replaces selected dash characters with a space, so a compound expression needs particular attention. Inspect the result against the intended words and values.</p>
        <p>Restore quotations, product names, mathematical notation, and identifiers from the source when a replacement is inappropriate. Disable that rule for the selected material. A visually simpler character is not automatically the correct character.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Mistake 3 — treating code as ordinary prose</h2>
        <p>Indentation, backticks, asterisks, and literal characters can be structural. Recover the code from the original and use the language&apos;s parser, formatter, or tests. Review a diff before accepting a mechanical edit.</p>
        <p>For a CSV export, return to the raw file and parse it into fields. Do not repair row boundaries by guessing after a global replacement. Preserve the source export while validating the transformed records.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Mistake 4 — losing links during a plain-text transfer</h2>
        <p>Plain text can preserve visible words while dropping rich link targets. Compare the original source and the destination preview. Reinsert each verified link with the editor&apos;s native controls.</p>
        <p>Check citations, image credits, and calls to action separately. A paragraph that reads smoothly may still point nowhere or at the wrong destination. Click through from the final preview.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Mistake 5 — interpreting a tidy result as a quality certificate</h2>
        <p>A spacing correction does not verify facts, originality, permissions, or an authorship claim. Review those questions using their own evidence. Keep unsupported guarantees out of the title and description.</p>
        <p>To prevent recurrence, retain the original, name the intended operation, test a small sample, and inspect the destination. If the sample changes meaning, narrow the operation before processing more text.</p>
      </section>
      <p className="mt-6">After recovering the original, inspect a suspicious span with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> before choosing a narrower repair.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
          <li><a href="https://www.unicode.org/reports/tr15/" rel="nofollow">Unicode normalization forms</a></li>
          <li><a href="https://www.rfc-editor.org/rfc/rfc4180" rel="nofollow">RFC 4180 CSV format</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/fix-chatgpt-formatting">Fix ChatGPT Formatting by Tracing the Symptom</Link></li>
          <li><Link href="/blog/how-to-clean-chatgpt-text">How to Clean ChatGPT Text: A First-Pass Method</Link></li>
        </ul>
      </nav>
    </article>
  );
}


