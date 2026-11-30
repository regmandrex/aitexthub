import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/common-problems-with-extra-spaces-in-documents-and-how-to-fix-them";
const headline = "Diagnosing Extra Spaces in Documents Before Replacing Them";
const description = "Use visible symptoms to distinguish typed spaces, paragraph settings, non-breaking characters, and table alignment, with a focused fix for each case.";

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
        <h2>Wide gaps inside a sentence</h2>
        <p>Copy a short affected sentence to a plain-text working copy. If it contains repeated ordinary spaces between words, a targeted replacement may help. Keep the original document so you can compare the result and recover formatting.</p>
        <p>If the plain-text copy contains one space per word, investigate paragraph alignment and layout in the document editor. Justified text can distribute space across a line. Deleting characters cannot correct a layout setting that created the visible gap.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Large gaps between paragraphs</h2>
        <p>Place the cursor at the boundary and inspect paragraph marks or the editor&apos;s formatting controls. Two empty paragraphs and paragraph spacing can look similar while requiring different corrections. Change one affected boundary first.</p>
        <p>For example, a heading followed by a large gap may have spacing-after applied to its style. Adjust that style if the spacing is unintended. Repeatedly pressing Delete can join content that should remain in separate paragraphs.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>A short phrase refuses to wrap</h2>
        <p>Inspect the character between the words. A non-breaking space has a line-breaking role, so replacing it with an ordinary space changes where a line may break. Make that change only when wrapping is what you want.</p>
        <p>A quantity and unit may deliberately stay together. Keep &apos;12 kg&apos; as a conceptual pair when the publication style requires it. Inspect the actual code point before assuming the visible blank is an accidental ordinary space.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Columns stop lining up after cleanup</h2>
        <p>A text table may depend on tabs or repeated spaces. Preserve a copy and move the content into an actual table if it belongs in a formatted document. Define columns before stripping the characters that hold the original alignment.</p>
        <p>For imported data, inspect the delimiter and use the destination application&apos;s import controls. Do not collapse spaces across a raw CSV file. Quoted fields and embedded line breaks need a parser that understands the file format.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Confirm the fix in the final layout</h2>
        <p>After one targeted change, inspect the surrounding paragraphs and a page boundary. If the document has a table of contents, footnotes, or references, include them in the check.</p>
        <p>Use a consistent paragraph style for recurring layout issues and a narrow text rule for recurring character issues. Keep those changes separate so a reviewer can see which one solved the symptom.</p>
      </section>
      <p className="mt-6">If the gap is caused by repeated ordinary spaces in prose, use the <Link href="/space-remover">Space Remover</Link> on a working selection rather than the entire mixed document.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.microsoft.com/en-us/word/training/find-and-replace-text-in-word" rel="nofollow">Find and replace in Word</a></li>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-quickly-fix-unwanted-spaces-in-word-documents">Fix Unwanted Spaces in Word Without Flattening the Document</Link></li>
          <li><Link href="/blog/the-best-ways-to-remove-blank-spaces-in-excel">Remove Extra Spaces in Excel While Preserving Source Data</Link></li>
        </ul>
      </nav>
    </article>
  );
}

