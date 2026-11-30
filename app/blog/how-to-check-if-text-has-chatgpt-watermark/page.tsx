import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-check-if-text-has-chatgpt-watermark";
const headline = "Checking a Claimed ChatGPT Watermark: Verify the Scanner's Scope";
const description = "Inspect what a watermark-branded tool actually checks and distinguish its formatting report from a provenance finding.";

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
        <h2>Read the operation behind the label</h2>
        <p>The watermark-branded scanners on this site use a formatting-signal function. It counts selected zero-width characters, non-breaking spaces, soft hyphens, byte-order marks, repeated whitespace, and repeated punctuation.</p>
        <p>That implementation gives a repeatable report about its supported patterns. It does not connect to ChatGPT&apos;s account records or verify a model-specific research watermark.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use two controls</h2>
        <p>Try an ordinary sentence as a control, then a constructed string containing three consecutive spaces. The second sample should trigger the repeated-whitespace check because of its characters.</p>
        <p>The same result would occur if you typed those spaces yourself. This control shows why a formatting flag cannot, by itself, identify the generator of the sentence.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Check model-specific claims</h2>
        <p>Several pages can call the same implementation under different model names. A different label is not evidence of different training, calibration, or accuracy.</p>
        <p>For an actual watermarking claim, look for a documented method, the system it applies to, and a validation procedure. A generic Unicode scan supplies a different measurement.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use the report for a practical task</h2>
        <p>If a draft has irregular spacing, inspect the flagged passage and decide which changes the document permits. Compare a targeted correction with the original.</p>
        <p>Do not convert a formatting summary into an unofficial authorship percentage. If provenance or institutional policy is the concern, gather the relevant records and use the appropriate review process.</p>
      </section>
      <p className="mt-6">For a separate character-level check, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> and retain the exact input for comparison.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2301.10226" rel="nofollow">A Watermark for Large Language Models</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/what-are-gpt-watermarks">What Are GPT Watermarks? Questions to Ask About a Research Claim</Link></li>
          <li><Link href="/blog/how-to-see-chatgpt-watermarks">How to See Hidden Characters in Text Copied from ChatGPT</Link></li>
        </ul>
      </nav>
    </article>
  );
}

