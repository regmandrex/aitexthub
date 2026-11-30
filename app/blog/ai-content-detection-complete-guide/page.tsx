import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/ai-content-detection-complete-guide";
const headline = "AI Content Detection Reports: A Practical Reading Guide";
const description = "Identify what an AI writing report measures, separate it from similarity matching, and decide what evidence to review next.";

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
        <h2>Identify the report type</h2>
        <p>Before interpreting a score, record the service, report date, document version, and the provider&apos;s definition of the result. An authorship estimate, a percentage of highlighted text, and a similarity percentage measure different things. Copying the same number into a comparison table does not make the measures equivalent.</p>
        <p>For example, a report that highlights part of a document does not necessarily assign that percentage as the probability that the entire document was AI-generated. Turnitin explains its qualifying-text measure separately from its similarity score. Consult the documentation for the report actually received.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Read passages before totals</h2>
        <p>Open each highlighted passage and inspect its evidence. Does the concern relate to an uncited source, an unexplained change in voice, a formulaic section, or only a model-generated label? Check quotations and citations against their sources. Resolve a source-attribution problem even if a separate AI score is low.</p>
        <p>Keep an annotated copy of the report. Use columns for the passage, the question raised, supporting drafts or sources, and the next action. This creates a review record rather than a list of unexplained percentages.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Account for limitations</h2>
        <p>A 2023 evaluation by Liang and colleagues found errors on non-native English samples for several tested detectors. Its dataset and product versions matter. Avoid transferring a historical benchmark percentage to a different current product.</p>
        <p>A local Unicode scan measures characters in a string. It cannot determine an external classifier&apos;s private features or establish that a particular author used AI. Use it to investigate an actual formatting problem.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Complete the review</h2>
        <p>Save the original document and report before editing. Ask the person responsible for the review which policy or publication requirement applies. Gather drafts, research notes, and references that help explain the passage.</p>
        <p>Make corrections for accuracy, attribution, or clarity and record them. A revised draft should satisfy the underlying writing requirement. Repeatedly changing wording until a number drops supplies little evidence about the original work.</p>
      </section>
      <p className="mt-6">For the character-scan branch of this review, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> on a copy and interpret its defined character list.</p>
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
          <li><Link href="/blog/how-does-an-ai-detector-work">How Does an AI Detector Work? Scores, Evidence, and Limitations</Link></li>
          <li><Link href="/blog/why-is-ai-detector-saying-my-writing-is-ai">Why Is an AI Detector Flagging My Writing? Build a Review Record</Link></li>
        </ul>
      </nav>
    </article>
  );
}

