import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/why-chatgpt-text-looks-messy-and-how-to-fix-it";
const headline = "Why ChatGPT Text Looks Messy After Copying";
const description = "Trace formatting problems across source text, clipboard transfer, destination styles, and rendered layout before choosing a fix.";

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
        <h2>Follow the transfer in stages</h2>
        <p>Keep the source response and compare it with a working plain-text copy and the destination preview. Note where the first difference appears. This helps distinguish content already present in the source from formatting introduced during transfer.</p>
        <p>A screenshot shows appearance but does not reveal every character or style. Use it alongside the actual text and editor settings. Do not infer a hidden watermark from a gap or unexpected font.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Source notation can appear as visible text</h2>
        <p>A response may contain Markdown headings, lists, code fences, or literal symbols. If the receiving application does not render that notation, the markers can remain visible. Decide whether you want plain text or formatted structure.</p>
        <p>For example, &apos;# Overview&apos; may be source notation for a heading in one workflow and a literal line in another. Create the intended heading using the receiving editor&apos;s controls when necessary.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>The clipboard can carry more than words</h2>
        <p>A copy operation may offer rich formatting as well as plain text. The receiving application decides how to use the available representation and its own styles. Different paste modes can therefore produce different results.</p>
        <p>Try a short sample with the application&apos;s documented paste controls. Check links afterward because a plain-text transfer can drop rich link destinations. Keep the source available while rebuilding structure.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Destination styles can create apparent spacing defects</h2>
        <p>Paragraph spacing, justification, and font metrics can change the look even when word characters match. Inspect the paragraph&apos;s style before deleting spaces. A document-level setting may affect many similar paragraphs.</p>
        <p>If a plain-text inspection reveals repeated ordinary spaces, repair that specific pattern. If a non-breaking space is involved, decide whether its wrapping behavior is desired. Keep character changes and style changes separate.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Check the saved output</h2>
        <p>Save or preview the destination and compare headings, list boundaries, links, quotations, and code. Reopen the draft if the application applies formatting on save.</p>
        <p>Record the application and the action that resolved the symptom if you share instructions with others. A reliable explanation ties a specific cause to an observed result. A single successful paste does not establish identical behavior across every editor and version.</p>
      </section>
      <p className="mt-6">If the transfer reveals suspicious characters, inspect the exact span with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> before changing styles or content.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.microsoft.com/en-us/word/training/find-and-replace-text-in-word" rel="nofollow">Find and replace in Word</a></li>
          <li><a href="https://support.google.com/docs/answer/179738" rel="nofollow">Google Docs keyboard shortcuts</a></li>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/fix-chatgpt-formatting">Fix ChatGPT Formatting by Tracing the Symptom</Link></li>
          <li><Link href="/blog/the-hidden-risks-of-copying-chatgpt-text">Copying ChatGPT Text into Word or Docs: What to Check</Link></li>
        </ul>
      </nav>
    </article>
  );
}


