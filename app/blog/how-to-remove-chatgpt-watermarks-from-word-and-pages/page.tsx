import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-remove-chatgpt-watermarks-from-word-and-pages";
const headline = "Cleaning Copied ChatGPT Text in Word and Pages";
const description = "Compare pasted text with document styles, preserve meaningful structure, and use targeted changes in Word or Pages.";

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
        <h2>Preserve the formatted original</h2>
        <p>Create a working copy before converting text. Include a short test passage with a heading, two paragraphs, a list, and a link. These features show what an import preserves and what a plain-text paste removes.</p>
        <p>If the document contains citations, equations, or names in multiple scripts, keep them in the comparison sample. A change that looks harmless in ordinary prose may damage those passages.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Inspect styles and typed characters separately</h2>
        <p>A large gap can come from paragraph spacing, an empty paragraph, or typed spaces. Review the editor&apos;s paragraph and style controls before deleting characters. A cleaner cannot change a document&apos;s style definitions by processing pasted text alone.</p>
        <p>In Word, use its Find and Replace interface to review a known repeated-space problem. In Pages, use the document&apos;s text and paragraph controls for the corresponding formatting issue. Menu labels and available controls vary by version.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use targeted replacement</h2>
        <p>For a hypothetical prose line &apos;April  report&apos; containing two ordinary spaces, a two-space to one-space replacement may be appropriate. Review a match first, especially inside a table or fixed-width section.</p>
        <p>For an unusual space, identify its code point and decide whether its line-breaking behavior is intentional. Preserve number-unit pairs or quotations when the spacing is meaningful.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Check the delivered document</h2>
        <p>Open the exported or shared result and compare headings, lists, links, and quotations. Check a narrow reading view if that is how recipients will use it.</p>
        <p>The workflow repairs observable formatting. It does not verify a watermarking mechanism or certify authorship. Use document inspection tools separately if the concern is file properties or revision history.</p>
      </section>
      <p className="mt-6">Inspect a small Word or Pages excerpt with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> when the symptom suggests a character-level issue.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.microsoft.com/en-us/word/training/find-and-replace-text-in-word" rel="nofollow">Find and replace in Word</a></li>
          <li><a href="https://support.apple.com/en-gb/guide/pages/tan6f943622b/mac" rel="nofollow">Copy and paste in Pages</a></li>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-remove-chatgpt-watermarks-from-word-with-screenshots">Remove Unwanted Characters in Word: A Text-Based Walkthrough</Link></li>
          <li><Link href="/blog/chatgpt-formatting-fixer-for-word-and-docs">Fixing ChatGPT Formatting in Word and Google Docs</Link></li>
        </ul>
      </nav>
    </article>
  );
}

