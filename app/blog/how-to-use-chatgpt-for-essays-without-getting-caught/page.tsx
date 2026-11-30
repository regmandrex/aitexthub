import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-use-chatgpt-for-essays-without-getting-caught";
const headline = "Using ChatGPT for Essays Within Your Course Rules";
const description = "Plan, research, revise, and disclose permitted AI assistance while keeping your essay grounded in your own work and verified sources.";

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
        <h2>Check the assignment before using a tool</h2>
        <p>Rules differ among courses and assignments. An instructor may permit brainstorming but prohibit generated prose, or allow grammar feedback while requiring disclosure. Read the instructions and ask about unclear cases before sharing an assessment prompt with an assistant.</p>
        <p>Make a simple record of the permitted tasks and the disclosure required. Follow any restrictions on uploading course materials, personal information, or unpublished research. Access to a tool does not determine whether a particular use is permitted.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use questions to develop your argument</h2>
        <p>Begin with your reading notes and a provisional thesis. If brainstorming is allowed, ask for questions that challenge the argument or for an outline that you will evaluate against the assignment. Decide which suggestions to keep based on the evidence you have read.</p>
        <p>For example, a prompt can ask, &apos;What assumptions would a reader question in this outline?&apos; That gives you an editing task to consider. It does not provide evidence for the thesis. Write the argument from sources you can locate, read, and explain.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Verify quotations and citations</h2>
        <p>Treat any suggested reference as a lead until you locate the source. Check the author, title, publication details, quoted wording, and the passage that supports your claim. A plausible citation can refer to a nonexistent work or misrepresent a real one.</p>
        <p>Keep page numbers or stable links in your research notes. Distinguish direct quotations from summaries as you draft. If a source contradicts the proposed argument, revise the argument instead of asking a tool to make the contradiction disappear.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Revise with a documented process</h2>
        <p>If feedback is allowed, request comments on a paragraph&apos;s clarity or organization. Compare each proposed edit with your meaning. Reject additions that introduce facts you cannot support or language you could not explain during a discussion.</p>
        <p>Save drafts and record the assistance actually used. A short disclosure can describe the task, such as brainstorming an outline or identifying unclear sentences, and the review you performed. Follow the format required by your institution.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Prepare and discuss the final submission</h2>
        <p>Check the final document for readable headings, correct citations, and accidental formatting problems. Review text exported from Word or a submission portal to confirm that quotations and references remain intact. Preserve the source document.</p>
        <p>If a detector result is questioned, request the report and follow the institution&apos;s review procedure. Research on detector fairness gives reasons for contextual review, but no generic score proves authorship. Formatting cleanup should address an actual presentation issue rather than a promised detector outcome.</p>
      </section>
      <section className="mt-8 space-y-3">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2304.02819" rel="nofollow">Detector fairness study and its evaluation context</a></li>
        </ul>
      </section>
      <p className="mt-6">If an allowed submission has a copied-formatting defect, the <Link href="/invisible-character-detector">Invisible Character Detector</Link> can inspect a working copy. Keep the assistance policy and required disclosure as separate requirements.</p>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/ai-watermarks-and-academic-integrity">AI Watermarks and Academic Integrity: A Responsible Review Workflow</Link></li>
          <li><Link href="/blog/how-to-humanize-ai-text">How to Humanize AI Text Through Specific, Verifiable Editing</Link></li>
        </ul>
      </nav>
    </article>
  );
}

