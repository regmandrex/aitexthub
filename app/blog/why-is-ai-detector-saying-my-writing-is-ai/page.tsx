import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/why-is-ai-detector-saying-my-writing-is-ai";
const headline = "Why Is an AI Detector Flagging My Writing? Build a Review Record";
const description = "Respond to a disputed flag using the actual report, version history, source notes, and the relevant review procedure.";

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
        <h2>Preserve the disputed version</h2>
        <p>Save the exact file that was evaluated and a copy of the full report. Note when the check ran and which service produced it. Editing immediately can make it harder to show which passages the result refers to.</p>
        <p>If an evaluator only supplies a headline score, ask for the score definition and the affected passages through the appropriate review channel. A screenshot with no document version or explanation is incomplete evidence.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Gather process evidence</h2>
        <p>Collect an outline, reading notes, citations, and draft history that actually exist. Organize them around the passages under discussion. Do not create backdated drafts or manufacture a writing history.</p>
        <p>For a hypothetical paragraph challenged as unusually polished, a useful record might show the original rough version, the source supporting its factual claim, and the revision that improved its wording. Explain any permitted editing assistance accurately.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Describe the limits without overclaiming</h2>
        <p>Detectors can make errors. Historical research also identifies fairness concerns in specific evaluation settings. These findings justify contextual review, but they do not prove that every disputed flag is wrong.</p>
        <p>Use the provider&apos;s own guide when interpreting the report. Avoid diagnosing its private algorithm from words such as &apos;furthermore&apos; or from the presence of a hidden space. Those observations alone cannot explain the score.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Prepare a focused response</h2>
        <p>List each concern, the evidence you can supply, and any genuine citation or accuracy correction you discovered. Follow the institution&apos;s or publisher&apos;s stated process and deadlines.</p>
        <p>Keep a presentation issue separate. If a copied paragraph contains unwanted spacing, repair a copy and describe the edit as formatting cleanup. Do not present that operation as proof of authorship or as a method that resolves the allegation.</p>
      </section>
      <p className="mt-6">Use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> for a separate formatting investigation if one is needed. Its findings do not resolve a disputed authorship score.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report" rel="nofollow">Turnitin&apos;s AI Writing Report guide</a></li>
          <li><a href="https://arxiv.org/abs/2304.02819" rel="nofollow">Detector fairness evaluation from 2023</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/why-your-text-is-flagged-as-ai">Why Your Text Is Flagged as AI: How to Read the Highlighted Passages</Link></li>
          <li><Link href="/blog/ai-watermarks-and-academic-integrity">AI Watermarks and Academic Integrity: A Responsible Review Workflow</Link></li>
        </ul>
      </nav>
    </article>
  );
}

