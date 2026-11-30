import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/what-are-gpt-watermarks";
const headline = "What Are GPT Watermarks? Questions to Ask About a Research Claim";
const description = "Evaluate a proposed text watermark by its generation procedure, detection requirements, and the evidence offered for a specific product.";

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
        <h2>Start with a named method</h2>
        <p>A claim about a text watermark needs an identifiable method. Ask what the generator changes, what input the detector needs, and what evidence counts as a match. The word &apos;watermark&apos; alone supplies none of those details.</p>
        <p>The paper A Watermark for Large Language Models describes a statistical token-selection method evaluated on an OPT-family model. That research setting should not be relabeled as proof about an unrelated public product.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Separate a method from a deployment</h2>
        <p>A published algorithm, a company&apos;s experiment, and a deployed product feature are different claims. Look for primary documentation tying the particular system and version to the stated mechanism.</p>
        <p>If a seller says it can remove a watermark, request the exact method it targets and the conditions of its evaluation. Generic cleanup of spaces does not demonstrate compatibility with a watermarking scheme.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Build an evidence record</h2>
        <p>For a hypothetical comparison, record the method name, tested generator, sample length, edits applied, detection rule, and reported errors. Mark missing information explicitly. Do not fill it with a guess based on a product label.</p>
        <p>Also distinguish a research result from an observation you made yourself. If you only inspected one copied paragraph, describe that paragraph rather than generalizing to every response from a model.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep everyday cleanup scoped</h2>
        <p>If your actual concern is a word that will not wrap or an exact search that fails, inspect its characters. A targeted character fix can answer that practical problem.</p>
        <p>Do not use an ordinary hidden-character report to certify authorship, account identity, or the absence of every watermark. Match the conclusion to the evidence collected.</p>
      </section>
      <p className="mt-6">For a character inventory, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> while keeping the claimed research mechanism as a separate question.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2301.10226" rel="nofollow">A Watermark for Large Language Models</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/ai-text-watermarks-explained">AI Text Watermarks, Classifier Scores, and Unicode: Three Different Checks</Link></li>
          <li><Link href="/blog/truth-about-chatgpt-watermarks-myths-vs-reality">ChatGPT Watermark Myths and the Evidence Needed to Check Them</Link></li>
        </ul>
      </nav>
    </article>
  );
}

