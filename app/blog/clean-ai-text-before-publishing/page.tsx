import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/clean-ai-text-before-publishing";
const headline = "Clean AI Text Before Publishing: A Solo Author's Release Check";
const description = "Use a compact release check for one article, covering evidence, original value, copied formatting, links, and the final public page.";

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
        <h2>Confirm the reader&apos;s task</h2>
        <p>Write a one-sentence answer to what the reader came to do. Read the draft against that answer. Remove tangents and supply any missing step that prevents the reader from completing the task.</p>
        <p>Identify the contribution you can show, such as a reproducible example, a documented comparison method, or an explanation grounded in primary references. Replacing words in an existing article is not sufficient evidence that your page offers distinct value.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Resolve claims before formatting</h2>
        <p>Check every date, specification, instruction, and numerical claim against suitable evidence. Follow each citation and confirm that it supports the nearby statement. Label constructed examples so they cannot be mistaken for customer results or product tests.</p>
        <p>Read the title and description after this check. They should describe the article you can support. If the body explains limitations, a headline promising guaranteed outcomes misrepresents the work.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Review copied text in a working version</h2>
        <p>Save the original before changing characters. Inspect the specific symptom, then apply the smallest correction. Keep quotation marks, units, names, and paragraph boundaries under review.</p>
        <p>For example, collapsing a repeated ordinary space is a different change from normalizing all Unicode. Leave code, data, and quotations out of a general prose cleanup pass. Rebuild document structure using the destination editor&apos;s native controls where appropriate.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Check the preview as a reader</h2>
        <p>Open links and check their destinations and labels. Inspect heading order, list boundaries, image descriptions, and tables. Copy a code sample from the preview and validate it in the environment the article specifies.</p>
        <p>Inspect a narrow viewport and keyboard navigation. If you have not performed a device or assistive-technology check, record that limitation instead of describing the page as fully tested.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Record the final release decision</h2>
        <p>Keep a short record of the revision, references checked, and outstanding limitations. Confirm that the canonical URL and publication details belong to this article before release.</p>
        <p>After publication, open the actual public URL and verify the visible result. A successful local preview or Git push does not establish that the production page contains the revision. Resolve material factual or functional issues before requesting a site review.</p>
      </section>
      <p className="mt-6">If the release check identifies a character-level defect, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> to inspect that specific span.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" rel="nofollow">Google guidance on generative content</a></li>
          <li><a href="https://wordpress.org/documentation/article/wordpress-block-editor/" rel="nofollow">WordPress block editor</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/comprehensive-guide-to-cleaning-ai-text-before-publishing">A Team Checklist for Cleaning AI-Assisted Content Before Publication</Link></li>
          <li><Link href="/blog/ultimate-workflow-detect-clean-and-format-chatgpt-text">A Staged Workflow for Inspecting, Cleaning, and Formatting ChatGPT Text</Link></li>
        </ul>
      </nav>
    </article>
  );
}


