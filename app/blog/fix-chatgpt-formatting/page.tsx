import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/fix-chatgpt-formatting";
const headline = "Fix ChatGPT Formatting by Tracing the Symptom";
const description = "Diagnose visible Markdown, flattened lists, unwanted gaps, and lost links in the application where the problem appears.";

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
        <h2>Choose one symptom to reproduce</h2>
        <p>Save the source and copy one affected section into a working note. Record where it came from and the application receiving it. A clean source and a damaged paste point to a transfer or destination problem.</p>
        <p>For a constructed sample, use a heading, two list items, and a short paragraph. Check which boundaries survive. Do not begin by deleting all punctuation or whitespace, because that removes evidence about the failure.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Literal hash marks or asterisks</h2>
        <p>The destination may be displaying Markdown source without rendering it. Decide whether you need rendered structure or plain text. Build headings and emphasis with the destination&apos;s native controls when it does not support the intended Markdown.</p>
        <p>Avoid removing every asterisk indiscriminately. Asterisks can represent list markers, emphasis, literal characters, or content in code. CommonMark describes context-dependent parsing, so a simple global replacement is not a complete converter.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Flattened lists or joined paragraphs</h2>
        <p>Compare the original boundaries with the destination. Restore actual paragraph and list structure. A line that begins with a typed number is not always part of a native list.</p>
        <p>If the source was already flattened, recover from the saved draft and define where boundaries belong. If only the paste is affected, try the editor&apos;s supported paste controls on a short sample and inspect the saved result.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Unwanted gaps or inconsistent type</h2>
        <p>Check paragraph spacing, styles, and justification before changing characters. If the working plain-text sample contains repeated ordinary spaces, a narrow replacement may address that defect. If the characters are correct, inspect layout settings.</p>
        <p>A paste that inherits a different font may need destination formatting or a style reset on the selected content. Keep headings and citations under review so the repair does not erase useful structure.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Links or code changed during transfer</h2>
        <p>Verify link targets against the source and restore them explicitly. For code, compare exact characters and indentation, then run the appropriate parser or tests. A visual check alone can miss a changed quote or hidden separator.</p>
        <p>Inspect the final preview and repeat the original symptom check. Keep a short record of which paste or formatting action resolved it. Do not infer an authorship or watermark conclusion from a document-formatting problem.</p>
      </section>
      <p className="mt-6">The <Link href="/invisible-character-detector">Invisible Character Detector</Link> can assist when the symptom involves actual characters. Repair styles and structure in the destination editor.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
          <li><a href="https://support.microsoft.com/en-us/word/training/find-and-replace-text-in-word" rel="nofollow">Find and replace in Word</a></li>
          <li><a href="https://support.google.com/docs/answer/179738" rel="nofollow">Google Docs keyboard shortcuts</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/why-chatgpt-text-looks-messy-and-how-to-fix-it">Why ChatGPT Text Looks Messy After Copying</Link></li>
          <li><Link href="/blog/chatgpt-formatting-fixer-for-word-and-docs">Fixing ChatGPT Formatting in Word and Google Docs</Link></li>
        </ul>
      </nav>
    </article>
  );
}


