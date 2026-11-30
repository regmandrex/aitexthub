import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/chatgpt-formatting-fixer-for-word-and-docs";
const headline = "Fixing ChatGPT Formatting in Word and Google Docs";
const description = "Use a controlled transfer sample in Word or Google Docs, rebuild native structure, and inspect links, styles, and exported output.";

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
        <h2>Prepare one representative excerpt</h2>
        <p>Save the original and choose a sample containing a heading, paragraph, list, and link. Include code or a table only if your document needs it. Identify the intended structure before transferring the sample.</p>
        <p>Paste into a working document and inspect the result. Use the supported paste controls for your application and platform. Menu names and shortcuts vary, so follow the current official documentation for the version you use.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Repair paragraph styles in the editor</h2>
        <p>Apply the document&apos;s native heading and paragraph styles to the relevant sections. Inspect the outline to confirm that visual headings are represented structurally. Keep a consistent hierarchy.</p>
        <p>If paragraph gaps are wrong, inspect spacing-before, spacing-after, empty paragraphs, and alignment. Deleting characters cannot fix every style problem. Make one controlled change and compare the surrounding content.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use targeted text replacement</h2>
        <p>For demonstrated repeated ordinary spaces in prose, replace a reviewed selection and inspect it. Avoid a global operation across code, tables, quotations, or meaningful alignment. Preserve the original so a mistaken replacement can be recovered.</p>
        <p>A search may miss a visually similar character because the actual code point differs. Inspect that span before broadening the replacement. Non-breaking spaces and language controls require context rather than automatic deletion.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Restore lists, tables, and references</h2>
        <p>Create native lists and tables where the document calls for them. Verify that numbering continues or restarts as intended. Do not rely only on typed spaces to hold columns in place.</p>
        <p>Check each link&apos;s actual destination and ensure citations still sit beside the claim they support. If a plain-text transfer removed link formatting, reinsert verified destinations using the editor&apos;s controls.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Inspect the document and its delivery format</h2>
        <p>Review the saved document in the application. If you deliver a PDF, export it using the application&apos;s supported workflow and inspect the resulting file for page boundaries, links, tables, and copied text.</p>
        <p>Keep application-specific checks separate. A successful result in Word does not demonstrate Google Docs compatibility, and an editor preview does not establish PDF output. This guide provides a validation sequence and does not claim completed cross-platform testing.</p>
      </section>
      <p className="mt-6">For a character-level defect in a Word or Docs excerpt, inspect the working sample with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> and keep the saved source document.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.microsoft.com/en-us/word/training/find-and-replace-text-in-word" rel="nofollow">Find and replace in Word</a></li>
          <li><a href="https://support.google.com/docs/answer/179738" rel="nofollow">Google Docs keyboard shortcuts</a></li>
          <li><a href="https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps" rel="nofollow">Microsoft PDF export guidance</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-quickly-fix-unwanted-spaces-in-word-documents">Fix Unwanted Spaces in Word Without Flattening the Document</Link></li>
          <li><Link href="/blog/how-to-remove-chatgpt-watermarks-from-word-and-pages">Cleaning Copied ChatGPT Text in Word and Pages</Link></li>
        </ul>
      </nav>
    </article>
  );
}


