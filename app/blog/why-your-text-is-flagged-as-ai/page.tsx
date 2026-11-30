import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/why-your-text-is-flagged-as-ai";
const headline = "Why Your Text Is Flagged as AI: How to Read the Highlighted Passages";
const description = "Work through highlighted passages, compare report types, and separate writing problems from unsupported authorship conclusions.";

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
        <h2>Check what the label means</h2>
        <p>Look up the specific service&apos;s definition of the displayed value. Some reports highlight spans of qualifying prose, while other interfaces use probability-like labels. Their numbers should not be compared without understanding those definitions.</p>
        <p>Also check whether the concern is a similarity match rather than an AI writing flag. A quotation can overlap a source legitimately, and a new sentence can still be classified by an authorship model.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Annotate a passage</h2>
        <p>Consider the hypothetical sentence &apos;Our solution delivers unprecedented value for every customer.&apos; An editor can identify vagueness and an unsupported universal claim without deciding whether AI wrote it.</p>
        <p>A useful annotation asks what value is meant, which customers are covered, and what evidence supports &apos;unprecedented.&apos; An appropriate revision replaces the claim with a specific, sourced benefit. Randomly substituting synonyms does not answer those questions.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Review surrounding context</h2>
        <p>Read the preceding and following paragraphs. Check terminology, citation style, and whether the passage fits the argument. If a source is paraphrased, compare the actual source to the draft and verify that the citation is retained.</p>
        <p>A sudden change in style can prompt a question, but it can also have ordinary explanations such as collaborative editing or quotation. Request relevant context instead of treating style alone as conclusive.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Record the action taken</h2>
        <p>Separate three outcomes in your notes: factual correction, citation correction, and wording clarification. Keep the original and explain material changes to the reviewer if required.</p>
        <p>If the issue is disputed authorship, preserve drafts and follow the formal review procedure. If the issue is awkward formatting, inspect the string or paragraph styles. A cleaner&apos;s output is evidence of the formatting changes it made, rather than an official response from an external detector.</p>
      </section>
      <p className="mt-6">If an annotation points to an actual character issue, inspect a copy with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> and keep that finding separate from the writing review.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report" rel="nofollow">Turnitin&apos;s AI Writing Report guide</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/why-is-ai-detector-saying-my-writing-is-ai">Why Is an AI Detector Flagging My Writing? Build a Review Record</Link></li>
          <li><Link href="/blog/how-does-an-ai-detector-work">How Does an AI Detector Work? Scores, Evidence, and Limitations</Link></li>
        </ul>
      </nav>
    </article>
  );
}

