import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/the-hidden-risks-of-copying-chatgpt-text";
const headline = "Copying ChatGPT Text into Word or Docs: What to Check";
const description = "Inspect pasted styles, links, paragraphs, and unusual characters without assuming that every formatting problem has the same cause.";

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
        <h2>Keep a comparison copy</h2>
        <p>Before replacing an existing document, paste a short section into a new draft. Include a heading, a list item, a link, and two paragraphs. This lets you inspect several structures without risking the full document.</p>
        <p>Compare the first and last words and any numbers or citations. Copy operations can fail because the selection was incomplete, which a character cleaner cannot repair.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Separate text from document styling</h2>
        <p>If the words are correct but a paragraph has a large gap, inspect its paragraph settings or style. If Markdown symbols are visible, check whether the destination interprets Markdown. If an exact search fails, inspect the actual characters.</p>
        <p>A single operation rarely addresses all three problems. Select the smallest correction that explains the observed symptom.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use plain-text paste selectively</h2>
        <p>Plain-text paste can remove rich styling, but it may also remove useful links, list structure, or emphasis. Keep a formatted copy when those features matter.</p>
        <p>A constructed test with a linked phrase is useful: compare ordinary paste with plain-text paste in the editor you will actually use. Check whether the phrase remains a link and whether the paragraphs are still separated.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Review the exported artifact</h2>
        <p>After formatting, export or share a test copy and open that result. Verify headings, lists, citations, and links. The document the recipient receives may differ from the editing view.</p>
        <p>A supported hidden character can be a useful diagnostic clue. It does not establish an AI author or predict a detector score. Record the actual formatting issue and its correction.</p>
      </section>
      <p className="mt-6">For a suspected copied character, inspect the excerpt with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> before changing the document&apos;s styles.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.microsoft.com/en-us/word/training/find-and-replace-text-in-word" rel="nofollow">Find and replace in Word</a></li>
          <li><a href="https://support.google.com/docs/answer/179738" rel="nofollow">Google Docs keyboard shortcuts</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/chatgpt-formatting-fixer-for-word-and-docs">Fixing ChatGPT Formatting in Word and Google Docs</Link></li>
          <li><Link href="/blog/how-to-quickly-fix-unwanted-spaces-in-word-documents">Fix Unwanted Spaces in Word Without Flattening the Document</Link></li>
        </ul>
      </nav>
    </article>
  );
}

