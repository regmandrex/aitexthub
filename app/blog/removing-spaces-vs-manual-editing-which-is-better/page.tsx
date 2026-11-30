import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/removing-spaces-vs-manual-editing-which-is-better";
const headline = "Space Removal or Manual Editing: Choose by the Exceptions";
const description = "Compare a repeatable spacing rule with a human review using concrete examples, an exception log, and a reversible batch process.";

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
        <h2>Count patterns rather than pages</h2>
        <p>A long document with one consistent defect may suit a narrow replacement. A short quotation with meaningful spacing may need careful manual editing. Length alone does not tell you how risky a batch operation will be.</p>
        <p>Take a small sample from the beginning, middle, and end. Note ordinary paragraphs, quotations, tables, lists, and code. Identify which areas follow the same rule and which need to be excluded.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>A useful automatic case</h2>
        <p>Suppose imported prose repeatedly contains two ordinary spaces between words, while paragraph boundaries are correct. A rule that collapses repeated horizontal spaces can address that pattern across the selected prose.</p>
        <p>Check the diff before applying it to the complete document. Confirm that the selection contains no text tables or indentation-sensitive material. A batch rule earns its use through predictable output, not through an unmeasured promise of time savings.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>A useful manual case</h2>
        <p>Consider a poem, an aligned plain-text table, or a quoted historical passage. Repeated spaces may form part of the work. A global replacement can erase the very structure you need to preserve.</p>
        <p>Manual review also helps when a visible gap comes from paragraph styles or justification. Change the relevant layout setting and inspect the page. Deleting spaces in another copy does not establish that you fixed the original document.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use a hybrid process for mixed material</h2>
        <p>Separate ordinary prose from exceptional blocks. Apply the rule only to the prose, then review the exceptions individually. Keep a short log such as &apos;table alignment retained&apos; or &apos;non-breaking space kept between quantity and unit&apos;.</p>
        <p>After recombining the sections, inspect headings and transitions for missing boundaries. Save the original and the rule settings. If a reviewer finds damage, those records make the change easier to reverse and reproduce.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Decide from observed results</h2>
        <p>Compare the accepted output with the original task requirement. If the rule creates many exceptions, use manual editing or a format-aware editor. If a manual change repeats reliably, consider automating only that exact change.</p>
        <p>No elapsed-time experiment was run for this comparison. The decision framework concerns consistency, exceptions, and reversibility. Measure your own review time before making a productivity claim.</p>
      </section>
      <p className="mt-6">Use the <Link href="/space-remover">Space Remover</Link> to evaluate the automatic case, with exceptional blocks excluded from the input.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/top-benefits-of-using-a-space-remover-tool">When a Space Remover Helps: Benefits You Can Verify</Link></li>
          <li><Link href="/blog/ai-text-cleanup-vs-manual-editing">AI Text Cleanup and Manual Editing in a Review Team</Link></li>
        </ul>
      </nav>
    </article>
  );
}

