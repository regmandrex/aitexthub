import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/the-best-ways-to-remove-blank-spaces-in-excel";
const headline = "Remove Extra Spaces in Excel While Preserving Source Data";
const description = "Use helper columns, explicit non-breaking-space replacement, and validation checks instead of cleaning raw spreadsheet records blindly.";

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
        <h2>Preserve the imported values</h2>
        <p>Keep the original column and create a helper column for the proposed change. Identify whether the field is prose, an identifier, a numeric value, or a code where leading spaces or zeroes matter.</p>
        <p>For a small test, put ordinary leading and repeated spaces around two words in A2. Compare =TRIM(A2) with the original before applying it to a whole range.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Handle a known non-breaking space</h2>
        <p>Excel TRIM targets ordinary ASCII spaces. If inspection identifies U+00A0, a helper formula such as =TRIM(SUBSTITUTE(A2,UNICHAR(160),CHAR(32))) can replace that character before trimming.</p>
        <p>Use the argument separator expected by your Excel locale. Compare sample results and preserve field types. The formula is a targeted text transformation, not a guarantee that every lookup or imported record is correct.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep different cleanup functions distinct</h2>
        <p>Excel CLEAN targets a specified set of nonprinting characters rather than all Unicode format characters. Power Query Text.Trim trims boundaries and has different behavior from Excel TRIM&apos;s handling of internal ordinary spaces.</p>
        <p>Document the function used and which field it affects. For recurring imports, verify the refresh result with representative records instead of assuming that a rule fitting one file fits every later file.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Validate before replacing the source</h2>
        <p>Use =LEN(A2)&lt;&gt;LEN(TRIM(A2)) to see whether that operation changes the string length. It does not decide whether the removed spaces were meaningful or detect every Unicode character.</p>
        <p>Check record counts, identifiers, and a few known matches. Retain formulas if ongoing recalculation is intended. Convert to values only after deciding that a static result is appropriate. Parse CSV before editing fields so quotes, delimiters, and embedded newlines remain intact.</p>
      </section>
      <p className="mt-6">The <Link href="/invisible-character-detector">Invisible Character Detector</Link> can help inspect a copied sample cell. Keep the actual spreadsheet transformation in reviewed helper columns.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.microsoft.com/en-us/excel/functions/trim-function" rel="nofollow">Excel TRIM</a></li>
          <li><a href="https://support.microsoft.com/en-us/excel/functions/clean-function" rel="nofollow">Excel CLEAN</a></li>
          <li><a href="https://learn.microsoft.com/en-us/powerquery-m/text-trim" rel="nofollow">Power Query Text.Trim</a></li>
          <li><a href="https://www.rfc-editor.org/rfc/rfc4180" rel="nofollow">RFC 4180 CSV format</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/common-problems-with-extra-spaces-in-documents-and-how-to-fix-them">Diagnosing Extra Spaces in Documents Before Replacing Them</Link></li>
          <li><Link href="/blog/how-to-delete-white-space-frequently-asked-questions">Deleting White Space: Answers for Text, Documents, and Data</Link></li>
        </ul>
      </nav>
    </article>
  );
}

