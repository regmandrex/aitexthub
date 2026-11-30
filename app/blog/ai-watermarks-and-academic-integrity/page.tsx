import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/ai-watermarks-and-academic-integrity";
const headline = "AI Watermarks and Academic Integrity: A Responsible Review Workflow";
const description = "Distinguish formatting problems from authorship evidence, document AI assistance, and respond constructively to questions about academic work.";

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
        <h2>Begin with the course requirements</h2>
        <p>Before using an AI assistant for coursework, read the assignment rules and any school guidance. Permission can differ for brainstorming, translation, grammar correction, drafting, and assessed answers. If the instructions are unclear, ask the instructor what assistance is allowed and how it should be disclosed.</p>
        <p>Keep a record of the assistance you used. For example, note whether a tool suggested an outline or generated a paragraph that you later revised. A disclosure should describe the actual contribution. A formatting cleanup step does not change how the ideas or wording were produced.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Separate character inspection from authorship evidence</h2>
        <p>A zero-width space or non-breaking space can occur in text from many sources. Finding one does not prove that an AI system wrote the assignment. A scanner that lists those characters is measuring text encoding rather than verifying academic conduct.</p>
        <p>Watermark research includes methods based on generated token patterns. Those methods have their own assumptions and detection procedures. A generic character remover should not be presented as a tool that erases every kind of provenance signal or establishes that an assignment follows school rules.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Understand the limits of detector research</h2>
        <p>In a 2023 evaluation, Liang and colleagues reported misclassification of non-native English writing samples by several GPT detectors. The finding gives educators a reason to examine fairness and testing conditions. It does not establish one current error rate for every commercial service.</p>
        <p>Use a detector report as material for discussion alongside the draft and writing process. Ask which product version was used, what the score represents, and which passages raised concern. Avoid treating an unexplained percentage as a complete account of how the work was written.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep evidence of your writing process</h2>
        <p>Save dated drafts, research notes, source passages, and revision history while working. Keep citations attached to the claims they support. If your editor provides version history, confirm that it is available before making major changes.</p>
        <p>For collaborative work, record each person&apos;s contribution. For permitted AI assistance, retain the relevant prompts or outputs when the course requires them. These records help you explain the work in context. They are more informative than repeatedly changing a paragraph to chase a detector score.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Respond to a disputed result</h2>
        <p>Request the report and the specific policy under review. Read the identified passages, compare them with your drafts, and prepare an explanation of your research and revisions. Correct citation mistakes or factual errors that you discover during this process.</p>
        <p>Follow the institution&apos;s review or appeal procedure and communicate calmly with the instructor. Explain any permitted assistance accurately. If you have no evidence for a claim about how a detector works, leave that claim out of your response. Focus on the work and the available records.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Prepare the final document safely</h2>
        <p>Formatting review is still worthwhile. Check that headings, quotations, references, and paragraph breaks survive the move into a submission portal. Keep the source document and inspect the exported version. Do not remove meaningful characters from names, equations, or non-Latin scripts without checking the result.</p>
        <p>If a cleaner helps with an actual spacing problem, use it on a copy. Compare the cleaned version, proofread it, and verify your citations. That workflow improves presentation while leaving disclosure and authorship questions to the course rules and the evidence of your writing process.</p>
      </section>
      <section className="mt-8 space-y-3">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2304.02819" rel="nofollow">GPT detectors and non-native English writers</a></li>
          <li><a href="https://arxiv.org/abs/2301.10226" rel="nofollow">Text watermark research</a></li>
        </ul>
      </section>
      <p className="mt-8">
        For formatting problems, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> to inspect a copy,
        or the <Link href="/ai-text-cleaner">AI Text Cleaner</Link> to apply selected cleanup rules.
      </p>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/are-ai-watermarks-ethical">Are AI Watermarks Ethical? A Framework for Evaluating Provenance Claims</Link></li>
          <li><Link href="/blog/how-to-use-chatgpt-for-essays-without-getting-caught">Using ChatGPT for Essays Within Your Course Rules</Link></li>
        </ul>
      </nav>
    </article>
  );
}

