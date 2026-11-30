import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/chatgpt-text-cleaner-iphone";
const headline = "Clean Copied Text on iPhone: Preserve Paragraphs and Check the Result";
const description = "Use an iPhone selection-and-paste workflow with a controlled sample and a separate check in the destination app.";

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
        <h2>Check selection boundaries</h2>
        <p>Use the selection controls available in the source app and inspect the selected range before copying. Apple&apos;s guide describes the system&apos;s text selection actions, while individual apps may expose different menus.</p>
        <p>Start with a short paragraph pair. Confirm the first and last words so an incomplete selection is not misdiagnosed as a cleanup error. Keep the original draft accessible.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Separate formatting from characters</h2>
        <p>A passage can carry rich styling, Markdown symbols, or unusual spaces. Those are different editing questions. A text field may preserve the words while dropping a link or a list&apos;s rich structure.</p>
        <p>For a hypothetical note with a bold heading and a linked phrase, compare ordinary paste with the output of a plain-text cleanup step. Decide whether losing those features is acceptable before processing the complete document.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Run only the needed rule</h2>
        <p>For repeated ordinary spaces in prose, inspect the Space Remover&apos;s options and test the paragraph pair. For a specific invisible character, inspect its code point before choosing a replacement.</p>
        <p>Review punctuation and line breaks in the output. If you need to preserve exact quotations, code, or meaningful Unicode, use a narrower operation or edit directly in the destination app.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Preview where the reader will see it</h2>
        <p>Paste into a new Notes, Mail, or document draft as appropriate. Check both paragraph separation and any structure that needs to be recreated. For email, review the recipient-facing draft rather than assuming the editor&apos;s appearance is identical.</p>
        <p>This workflow is based on documented selection behavior and a constructed sample. It still needs verification on your actual app and iOS version, especially when sharing restricted material.</p>
      </section>
      <p className="mt-6">Use the <Link href="/space-remover">Space Remover</Link> for the selected spacing task on iPhone, then verify the output after pasting it.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.apple.com/guide/iphone/select-cut-copy-and-paste-text-iph1a9cae52c/ios" rel="nofollow">Select and copy text on iPhone</a></li>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/chatgpt-watermark-remover-mobile">Inspect Hidden Characters on a Phone Before Cleaning Text</Link></li>
          <li><Link href="/blog/chatgpt-formatting-fixer-for-word-and-docs">Fixing ChatGPT Formatting in Word and Google Docs</Link></li>
        </ul>
      </nav>
    </article>
  );
}


