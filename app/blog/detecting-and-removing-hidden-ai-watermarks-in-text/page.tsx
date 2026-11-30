import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/detecting-and-removing-hidden-ai-watermarks-in-text";
const headline = "Auditing Hidden-Character Claims with a Reproducible Fixture";
const description = "Build a small inspection fixture with known characters, compare reported findings, and document exactly what a scanner can and cannot establish.";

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
        <h2>State the claim being tested</h2>
        <p>This exercise tests whether a scanner reports selected characters in known strings. It does not test authorship, a provider&apos;s watermark deployment, or resistance to a statistical detector. Write that scope at the top of the comparison record.</p>
        <p>Choose non-sensitive constructed inputs so you know their contents. The example below includes a plain string, a zero-width space, and a non-breaking space. The expected count is defined before running the scanner.</p>
        <pre data-example="javascript"><code>{"const fixtures = [\n  { name: \"plain\", text: \"red fox\", expected: 0 },\n  { name: \"zero-width\", text: \"red\\u200Bfox\", expected: 1 },\n  { name: \"non-breaking\", text: \"red\\u00A0fox\", expected: 1 }\n];\nconst selected = /[\\u200B\\u00A0]/g;\nfor (const fixture of fixtures) {\n  const count = (fixture.text.match(selected) || []).length;\n  console.assert(count === fixture.expected, fixture.name);\n}"}</code></pre>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Compare the interface with the known input</h2>
        <p>Paste each fixture separately. Record the characters reported, occurrence counts if provided, and whether the result contains annotations. A scanner that checks a fixed list may intentionally omit other characters.</p>
        <p>If it reports a different count, inspect the exact pasted code points and the documented scope. The clipboard or receiving application may have transformed the input. Do not attribute a discrepancy to a model without investigating the transfer.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Test a selected repair separately</h2>
        <p>Copy the working fixture, apply one explicit replacement, and inspect it again. For a non-breaking space, decide whether the desired result is an ordinary space or deletion. Those produce different strings.</p>
        <p>Retain both versions and the rule. If using this site&apos;s inspector, remember that its marked output is explanatory. Labels in square brackets are not automatically a cleaned publication copy.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Add a meaningful exception</h2>
        <p>Include a case where a joiner, direction mark, or line-breaking choice belongs in the text. Ask someone familiar with the language or format to define the expected result when necessary.</p>
        <p>An operation that removes all reported characters can pass a simplistic empty-result check while damaging the content. Successful inspection and successful cleanup have different acceptance criteria.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Report only the measured observation</h2>
        <p>A useful report says which fixtures were used, what the scanner found, what changed, and which checks were outside scope. If you did not run a third-party product, do not present a product ranking or accuracy claim.</p>
        <p>A statistical watermark method needs its own specified verification procedure. These fixtures contain deliberately inserted characters and cannot establish whether unrelated text carries such a watermark.</p>
      </section>
      <p className="mt-6">Run the constructed fixtures through the <Link href="/invisible-character-detector">Invisible Character Detector</Link> and record which selected characters it marks.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
          <li><a href="https://arxiv.org/abs/2301.10226" rel="nofollow">A Watermark for Large Language Models</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-see-chatgpt-watermarks">How to See Hidden Characters in Text Copied from ChatGPT</Link></li>
          <li><Link href="/blog/remove-hidden-ai-watermarks-guide">A Minimal-Change Guide to Hidden Characters in AI Text</Link></li>
        </ul>
      </nav>
    </article>
  );
}


