import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/does-chatgpt-watermark-text";
const headline = "Does ChatGPT Watermark Text? What a Character Scan Can Tell You";
const description = "Understand what hidden characters reveal, how text watermark research works, and how to inspect copied ChatGPT text without making unsupported authorship claims.";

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
        <h2>Start with the evidence in your own text</h2>
        <p>Finding an unusual character in a ChatGPT response tells you that the character exists in the copied string. It does not establish who wrote the text, why the character appeared, or whether a watermarking system was involved. The same character can occur in a document written by a person or copied from a website.</p>
        <p>Separate three questions when investigating a draft. Does it contain formatting characters? Does an authorship classifier assign it a score? Has a particular watermark been verified using the corresponding detection method? A character counter answers only the first question.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>A watermark can live in word choices</h2>
        <p>Text watermark research includes methods that influence token selection while a model generates a response. The proposed detection test checks for the expected statistical pattern. That process differs from finding a zero-width space or deleting a byte-order mark.</p>
        <p>The paper A Watermark for Large Language Models describes a token-selection approach and tests it on an OPT-family model. Its results should not be presented as proof that ChatGPT deploys that system. A research proposal, a product announcement, and verification of a specific sample are different kinds of evidence.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Inspect a reproducible sample</h2>
        <p>Try this JavaScript in a browser console with a sample you control. The escape sequence inserts one non-breaking space between two words. The code shows the underlying code point without making any claim about the author.</p>
        <p>For a real document, inspect a copy rather than changing the only version. Note the application where the text originated and the application where it was pasted. If a problem appears only after one copy step, that helps identify the formatting boundary responsible.</p>
        <pre><code>{"const sample = \"annual\\u00A0report\";\nconsole.log(Array.from(sample, ch =>\n  \"U+\" + ch.codePointAt(0).toString(16).toUpperCase()\n));"}</code></pre>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Decide whether replacement is appropriate</h2>
        <p>A non-breaking space keeps adjacent content together on a line. Replacing it with an ordinary space changes wrapping. A zero-width space can provide a line-break opportunity. A joiner can affect script shaping or emoji. These characters have legitimate uses, so removing every invisible character indiscriminately can damage text.</p>
        <p>For ordinary English prose, compare the original and cleaned versions in the destination editor. For source code, identifiers, quotations, mathematical notation, and multilingual material, review individual changes. Keep the original file so you can recover meaningful characters.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use the right conclusion</h2>
        <p>A character scan can help explain an unexpected line wrap or a failed exact-text search. It cannot verify an account-specific tracking identifier, certify that a draft is human-written, or predict a commercial AI detector result.</p>
        <p>If you need evidence about a product&apos;s watermarking behavior, consult that provider&apos;s current documentation and the detection method for the stated watermark. Do not infer a deployment schedule from a research paper. For editing, focus on observable formatting problems and the accuracy of the draft.</p>
      </section>
      <section className="mt-8 space-y-3">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2301.10226" rel="nofollow">A Watermark for Large Language Models</a></li>
          <li><a href="https://www.unicode.org/reports/tr15/" rel="nofollow">Unicode normalization forms</a></li>
        </ul>
      </section>
      <p className="mt-8">
        For formatting problems, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> to inspect a copy,
        or the <Link href="/ai-text-cleaner">AI Text Cleaner</Link> to apply selected cleanup rules.
      </p>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/what-are-gpt-watermarks">What Are GPT Watermarks? Questions to Ask About a Research Claim</Link></li>
          <li><Link href="/blog/truth-about-chatgpt-watermarks-myths-vs-reality">ChatGPT Watermark Myths and the Evidence Needed to Check Them</Link></li>
        </ul>
      </nav>
    </article>
  );
}

