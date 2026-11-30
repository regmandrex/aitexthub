import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/where-to-check-ai-writing";
const headline = "Where to Check AI Writing: Choose the Check You Need";
const description = "Choose between source verification, editorial feedback, authorship reports, and local character inspection based on the problem in your draft.";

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
        <h2>Start with the question</h2>
        <p>If you want to know whether a claim is true, open its primary source. If you want to know whether a quotation is credited, compare the wording and citation. If the text wraps strangely after pasting, inspect its characters or document styles. An AI authorship estimate answers none of those questions completely.</p>
        <p>Write the task in one sentence before choosing a service. &apos;Check that these three references exist&apos; is more useful than &apos;check my AI writing&apos; because it defines a result you can verify.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use editorial feedback deliberately</h2>
        <p>A general AI review can suggest clearer structure or identify vague statements, but its suggestions require checking. Ask it to quote the passage that needs work and explain the issue. Reject additions that invent evidence or change your meaning.</p>
        <p>The AI-assisted tools on this site can send text to a server. The local character inspector follows a different processing path. Review the selected tool&apos;s disclosure before submitting confidential or restricted material.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Read a provider report in context</h2>
        <p>When a school or publisher names a service, use that service&apos;s documentation to understand its output. A site with a similar tool name does not necessarily connect to that service or have access to its source database.</p>
        <p>Record the version of the draft you submitted and retain the actual report. An unofficial AI-generated critique cannot be represented as an official Turnitin or GPTZero result.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>A practical three-check workflow</h2>
        <p>For a short product description, first verify the specifications against the product documentation. Next, edit for clarity and check the required wording. Finally, preview it in the destination editor and inspect any observed spacing problem.</p>
        <p>That workflow produces three separate findings: verified facts, editorial changes, and presentation checks. It is more informative than treating one detector number as a certificate that the description is accurate, original, and ready to publish.</p>
      </section>
      <p className="mt-6">If your question concerns an invisible character, try the <Link href="/invisible-character-detector">Invisible Character Detector</Link> rather than treating an authorship score as a code-point inventory.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report" rel="nofollow">Turnitin&apos;s AI Writing Report guide</a></li>
          <li><a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" rel="nofollow">Google guidance on generative content</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/ai-content-detection-complete-guide">AI Content Detection Reports: A Practical Reading Guide</Link></li>
          <li><Link href="/blog/how-to-see-chatgpt-watermarks">How to See Hidden Characters in Text Copied from ChatGPT</Link></li>
        </ul>
      </nav>
    </article>
  );
}

