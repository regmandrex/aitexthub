import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-does-an-ai-detector-work";
const headline = "How Does an AI Detector Work? Scores, Evidence, and Limitations";
const description = "Learn how authorship classifiers differ from plagiarism searches and character scans, and how to interpret their results responsibly.";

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
        <h2>Three checks that answer different questions</h2>
        <p>An AI authorship classifier estimates whether text resembles patterns associated with its training examples. A source-matching service searches for overlap with other documents. A character inspector lists code points and formatting artifacts. These processes can appear together in a product, but their outputs answer different questions.</p>
        <p>A similarity match may be a correctly quoted passage. A classifier can flag original writing. A character scan can find a non-breaking space in a sentence typed by a person. Before using a result, identify the operation that produced it.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>What a classifier learns</h2>
        <p>A classifier can learn relationships among word choices, syntax, and other features from labeled data. Its performance depends on how closely the material being reviewed resembles its evaluation data. Commercial implementations differ, and a general explanation cannot reveal the private algorithm of a named provider.</p>
        <p>Perplexity describes how surprising a sequence is to a particular language model. It is not an author identity test. A predictable sentence can come from a template, a familiar expression, or a carefully edited human document. Sentence-length variation is similarly an observation about style rather than proof of origin.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Why scores require context</h2>
        <p>Some interfaces display a probability-like score, while others mark passages or report a proportion of a document. Those measures should not be treated as interchangeable. Read the provider&apos;s explanation of the reported value before interpreting it.</p>
        <p>Short extracts, unusual genres, translations, and text edited by multiple people may differ from a test dataset. An evaluation should state the document population, detector version, decision threshold, and the types of mistakes counted. Without those details, a single accuracy claim gives little guidance about your own material.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Evidence about errors</h2>
        <p>The 2023 study by Liang and colleagues found that several evaluated GPT detectors misclassified non-native English writing samples. That result supports careful scrutiny of fairness and evaluation design. It should be cited with its dataset and historical context rather than turned into a universal error percentage.</p>
        <p>A positive flag merits review of the writing process and supporting evidence. It should not replace reading the document or checking its sources. A negative result also does not verify that every statement is accurate or that every passage is properly attributed.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>What formatting tools can measure</h2>
        <p>A local character inspector can identify a known Unicode code point and show its position. A cleaner can apply selected transformations such as replacing a non-breaking space. You can verify those operations by inspecting the input and output.</p>
        <p>Those operations do not reproduce an external service&apos;s authorship model or source database. This site cannot obtain an official Turnitin or GPTZero score through a general AI writing prompt. A generated critique is an editorial suggestion and should be labeled accordingly.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Review a flagged draft methodically</h2>
        <p>First, read the report&apos;s definition of its score and save the original draft. Gather notes, citations, version history, and the assignment or publishing rules. Look at the specific passages, not just the headline number.</p>
        <p>Next, check whether the real concern is unattributed copying, unsupported facts, formulaic writing, or the use of AI assistance contrary to a policy. Address that concern directly. If the document also has broken spacing, repair it in a separate copy and compare the result. Do not describe formatting cleanup as evidence about authorship.</p>
      </section>
      <section className="mt-8 space-y-3">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2304.02819" rel="nofollow">Detector fairness evaluation</a></li>
          <li><a href="https://arxiv.org/abs/2301.10226" rel="nofollow">An example of a distinct watermark detection approach</a></li>
        </ul>
      </section>
      <p className="mt-8">
        For formatting problems, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> to inspect a copy,
        or the <Link href="/ai-text-cleaner">AI Text Cleaner</Link> to apply selected cleanup rules.
      </p>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/ai-content-detection-complete-guide">AI Content Detection Reports: A Practical Reading Guide</Link></li>
          <li><Link href="/blog/how-ai-detection-tools-work-and-why-they-get-it-wrong">Why AI Detection Tools Get Results Wrong: Review the Evaluation</Link></li>
        </ul>
      </nav>
    </article>
  );
}

