import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/chatgpt-text-to-wordpress-cleanest-copy-paste-workflow";
const headline = "Copying ChatGPT Text into WordPress Without Losing Structure";
const description = "Move a draft into native WordPress blocks, verify code and links, and inspect the saved preview before publishing.";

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
        <h2>Prepare a small transfer sample</h2>
        <p>Save the source draft and choose a representative excerpt with a heading, paragraph, list, link, and code sample if the article uses one. Keep the factual references alongside it. Avoid debugging a long article in a single paste.</p>
        <p>Paste the sample into a draft and inspect what your current editor created. WordPress versions, plugins, and the source clipboard format can affect the result. This guide describes checks to perform and does not claim a completed plugin compatibility test.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Review native blocks</h2>
        <p>Check the block list and confirm that headings are headings, list items belong to a list, and paragraphs are separate where intended. Use the page title and heading levels consistently so the article&apos;s outline is understandable.</p>
        <p>If literal Markdown markers remain visible, convert the relevant material using a supported editor workflow or rebuild those blocks. A character-removal pass cannot reliably turn every Markdown construct into the intended block structure.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Handle code and links deliberately</h2>
        <p>Use a Code block for a snippet meant to be displayed. Inspect indentation, quotes, angle brackets, and line breaks. Copy the snippet from the preview into a scratch file and run the relevant validation.</p>
        <p>Select each link and inspect its full destination. Rich links may be lost during a plain-text transfer, while visible URL text can differ from the target. Restore citations and image credits using the editor&apos;s controls.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep cleanup outside special blocks</h2>
        <p>If ordinary prose has repeated spaces, repair only the affected prose. Exclude code, quotations whose form matters, and aligned material. Keep the original so you can compare the result.</p>
        <p>Do not paste arbitrary generated HTML into a custom HTML block merely to preserve appearance. Review the need for markup and its security separately. Native blocks are usually easier to inspect for routine article structure.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Save and inspect the actual preview</h2>
        <p>Save the draft, reopen its preview, and check headings, tables, images, links, and a narrow layout. Check the title and excerpt used in the article listing. If an SEO plugin manages canonical information, verify the served result after configuration.</p>
        <p>After publication, open the public URL and compare it with the approved preview. Record the WordPress version and material plugins if you report a workflow result. A successful paste in one setup does not establish identical behavior in every installation.</p>
      </section>
      <p className="mt-6">If the prose sample contains repeated spaces, check it in the <Link href="/space-remover">Space Remover</Link> before rebuilding the WordPress blocks.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://wordpress.org/documentation/article/wordpress-block-editor/" rel="nofollow">WordPress block editor</a></li>
          <li><a href="https://wordpress.org/documentation/article/code-block/" rel="nofollow">WordPress Code block</a></li>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/fix-chatgpt-formatting">Fix ChatGPT Formatting by Tracing the Symptom</Link></li>
          <li><Link href="/blog/clean-ai-text-before-publishing">Clean AI Text Before Publishing: A Solo Author&apos;s Release Check</Link></li>
        </ul>
      </nav>
    </article>
  );
}


