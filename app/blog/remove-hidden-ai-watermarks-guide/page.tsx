import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/remove-hidden-ai-watermarks-guide";
const headline = "A Minimal-Change Guide to Hidden Characters in AI Text";
const description = "Find one hidden-character problem, establish the intended output, and apply a reversible repair without stripping useful language or layout controls.";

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
        <h2>Start with the symptom and preserve the original</h2>
        <p>Write down the failure you can reproduce. Perhaps a search misses a visible word or a short phrase refuses to wrap. Save the original text before inspecting it, especially if it is evidence in a review.</p>
        <p>Reproduce the issue in a small non-sensitive sample. Copy the exact affected span rather than retyping it, because retyping can remove the character you need to investigate.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Inspect before replacing</h2>
        <p>Use a code-point view or this site&apos;s defined character inspector to identify candidates. The inspector marks selected characters in its output. A label such as [ZWSP] is an annotation for review, so it should not be pasted into the publication as cleaned prose.</p>
        <p>A character&apos;s presence does not establish who wrote the passage. Evaluate its role in the actual language and destination. Joiners and direction marks deserve particular care in multilingual text.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Define the smallest repair</h2>
        <p>For a constructed identifier &apos;item&apos; followed by U+200B and &apos;Code&apos;, the intended value may be &apos;itemCode&apos;. If that exact value is required by a documented schema, removing the one separator is a testable repair.</p>
        <p>In a prose phrase containing a non-breaking space, the desired change may be an ordinary space. Deletion would join the words and create a different defect. State whether the operation deletes a character or replaces it with another.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Compare both text and behavior</h2>
        <p>Inspect a diff or character inventory after the edit. Repeat the failed search, comparison, or line-wrap check. Confirm that adjacent words, punctuation, and paragraph boundaries remain correct.</p>
        <p>If the problem persists, revisit the diagnosis. Do not broaden the rule to remove every invisible character merely because the first attempt did not help. A document style or application setting can create a similar visible symptom.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep the repair record specific</h2>
        <p>Record the selected span, the code point, the operation, and the observed result. Keep the unchanged source available. For repeated work, turn the exact accepted example into a regression fixture.</p>
        <p>This process repairs an identified text defect. It does not verify or remove a statistical watermark, establish permission to reuse a source, or certify compliance with an authorship policy.</p>
      </section>
      <p className="mt-6">Inspect the retained sample with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> and define the desired replacement separately.</p>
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
          <li><Link href="/blog/detecting-and-removing-hidden-ai-watermarks-in-text">Auditing Hidden-Character Claims with a Reproducible Fixture</Link></li>
          <li><Link href="/blog/how-to-remove-chatgpt-watermarks-and-hidden-characters">Removing Hidden Characters from ChatGPT Text with a Change Log</Link></li>
        </ul>
      </nav>
    </article>
  );
}


