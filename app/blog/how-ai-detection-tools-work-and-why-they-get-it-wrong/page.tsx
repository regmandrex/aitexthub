import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-ai-detection-tools-work-and-why-they-get-it-wrong";
const headline = "Why AI Detection Tools Get Results Wrong: Review the Evaluation";
const description = "Examine datasets, thresholds, errors, and document changes before applying a detector's benchmark to a real writing decision.";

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
        <h2>Ask what was evaluated</h2>
        <p>A performance claim needs a named product version, a collection of documents, and a definition of the mistakes counted. A result from one language, genre, or time period should not automatically be applied to every document today.</p>
        <p>Check whether the evaluation includes human-written controls that resemble your actual use case. A benchmark containing only obvious generated passages cannot answer how often a human draft is incorrectly flagged.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Distinguish errors</h2>
        <p>A false positive flags material that should not have been flagged under the evaluation&apos;s labeling rules. A false negative misses material that the evaluation intended to detect. The consequences depend on the decision being made.</p>
        <p>A 2023 study of several GPT detectors reported misclassification on non-native English writing samples. It provides a reason to examine fairness and test design, rather than a universal error rate for every current system.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use a small hypothetical evaluation</h2>
        <p>Imagine a test with 20 human-written control passages and 20 generated passages. If a detector flags two controls and 16 generated passages, record both counts and the sample definitions. Do not report only the 16 successful flags.</p>
        <p>This is an arithmetic illustration, not a measurement of a named product. A real evaluation also needs enough representative material, reliable labels, and a reproducible procedure.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Apply the result cautiously</h2>
        <p>For a disputed report, keep the document version, read the provider&apos;s explanation, and examine the affected passages with available writing-process evidence.</p>
        <p>Running several unvalidated checkers and averaging their numbers does not automatically improve accuracy. Character inspection, similarity matching, and authorship estimates should retain their separate meanings.</p>
      </section>
      <p className="mt-6">A formatting check with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> measures a different property from an authorship classifier and should be recorded separately.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2304.02819" rel="nofollow">Detector fairness evaluation from 2023</a></li>
          <li><a href="https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report" rel="nofollow">Turnitin&apos;s AI Writing Report guide</a></li>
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

