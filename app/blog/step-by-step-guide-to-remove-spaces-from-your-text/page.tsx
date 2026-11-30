import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/step-by-step-guide-to-remove-spaces-from-your-text";
const headline = "Remove Spaces Step by Step: Choose Collapse, Trim, or Join";
const description = "Use three deliberately different samples to choose a whitespace operation before changing a document.";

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
        <h2>Compare the three requests</h2>
        <p>Collapsing changes &apos;a  b&apos; into &apos;a b&apos;. Trimming changes &apos;  a b  &apos; into &apos;a b&apos;. Removing spaces changes &apos;a b&apos; into &apos;ab&apos;. Write down which result you want before choosing an option.</p>
        <p>These examples use ordinary spaces. An unusual Unicode character or a tab may need a different rule, and a page label does not specify all supported characters.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Prepare a representative selection</h2>
        <p>Copy a small passage including a paragraph break and any intended indentation. Keep the original. Check selection boundaries so omitted words do not get mistaken for a transformation.</p>
        <p>If the content is Markdown, include a list or code block in the sample. Indentation can affect its interpretation.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Run and compare</h2>
        <p>Apply the chosen rule and inspect the whole output. Confirm the expected change on the known sample and confirm that the paragraph or structure you wanted to preserve remains.</p>
        <p>If the result differs from your stated expectation, stop and examine the enabled settings. Do not repair a damaged output by guessing what the original probably contained.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Move the result deliberately</h2>
        <p>Paste into a new destination draft and review it there. Keep rich formatting separate from a plain-text spacing operation.</p>
        <p>For source files, use a parser or formatter appropriate to the language. A string that looks tidier may still have different syntax or data semantics.</p>
      </section>
      <p className="mt-6">Compare trim, collapse, and remove-all settings in the <Link href="/space-remover">Space Remover</Link> with the expected outputs defined above.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/what-is-a-space-remover-tool">What Is a Space Remover Tool? Operations and Preservation Rules</Link></li>
          <li><Link href="/blog/how-to-effectively-remove-spaces-from-text-expert-tips">Writing Safe Whitespace Rules for Repeated Cleanup Tasks</Link></li>
        </ul>
      </nav>
    </article>
  );
}

