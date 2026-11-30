import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-remove-extra-spaces-from-text-online";
const headline = "Remove Extra Spaces Online: A Controlled Prose Example";
const description = "Apply a repeated-space cleanup to a small passage, compare the output, and verify the destination draft.";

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
        <h2>Start with plain prose</h2>
        <p>Choose a short passage that has genuinely unwanted repeated ordinary spaces. Keep an untouched copy. A code block or quoted data record is a different task because its spacing can carry meaning.</p>
        <p>For a constructed test, use two lines: one with &apos;green  field&apos; and a second with &apos;next paragraph&apos;. The expected prose cleanup reduces the double space while preserving the newline.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Select the Space Remover mode</h2>
        <p>Open the Space Remover and review its options before running the sample. Default prose settings trim lines and collapse repeated spaces. They can also normalize selected spacing characters.</p>
        <p>Do not switch to remove-all mode unless joining the words is intentional. Inspect the difference between &apos;green field&apos; and &apos;greenfield&apos; before making a whole-document decision.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Compare the complete output</h2>
        <p>Check both the first and last words, punctuation, and paragraph boundaries. If anything meaningful changes, preserve the original and use a narrower rule.</p>
        <p>When using a browser copy control, verify the destination paste. A blocked clipboard permission or incomplete selection is not evidence that the cleanup itself failed.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep the final check in context</h2>
        <p>Paste into a new draft in the intended editor and inspect the result there. Reapply rich headings or links only when you intended to convert to plain text.</p>
        <p>Use a language-aware formatter for source code and parse structured records before field-level cleanup. An online prose operation should not silently become a whole-file data migration.</p>
      </section>
      <p className="mt-6">Use the <Link href="/space-remover">Space Remover</Link> for the one-off prose example and keep the original beside the result.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/step-by-step-guide-to-remove-spaces-from-your-text">Remove Spaces Step by Step: Choose Collapse, Trim, or Join</Link></li>
          <li><Link href="/blog/removing-spaces-vs-manual-editing-which-is-better">Space Removal or Manual Editing: Choose by the Exceptions</Link></li>
        </ul>
      </nav>
    </article>
  );
}

