import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/why-ai-watermarks-matter-and-how-to-clean-chatgpt-text-safely";
const headline = "Why Watermark Claims Matter When Cleaning AI-Assisted Text";
const description = "Keep source attribution, document history, character cleanup, and statistical watermark claims separate when preparing a draft for publication.";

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
        <h2>Preserve the context before changing text</h2>
        <p>If someone has asked you to review a disputed document, keep an unchanged copy and its available revision history. Record where the file came from and what question the review is meant to answer.</p>
        <p>A request to repair pasted spacing is different from a request to establish origin. Removing characters before recording the original makes later comparisons harder. Decide which task you are performing and retain the evidence needed for it.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Identify the claimed mechanism</h2>
        <p>Ask whether the claim concerns a visible page watermark, file metadata, a specific character sequence, or a statistical method. Each requires a different examination. The word &apos;watermark&apos; alone does not identify the mechanism.</p>
        <p>Published language-model watermark research describes schemes with defined generation and detection assumptions. A generic search for invisible Unicode does not reproduce those schemes. Ask for the claimed method and verification requirements before treating a scan as provenance evidence.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Clean a demonstrated formatting problem</h2>
        <p>For an ordinary publishing copy, inspect the actual character behind the symptom. A line-breaking character may have a useful purpose. Replace it only if the intended typography or destination requires a different behavior.</p>
        <p>Keep the change log specific. &apos;Changed three non-breaking spaces to ordinary spaces in the working copy&apos; explains an edit. &apos;Removed proof of AI&apos; asserts a conclusion that the operation cannot establish.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Retain attribution and disclosure</h2>
        <p>Preserve citations, licenses, quotations, and required acknowledgments during cleanup. Check the publisher&apos;s or institution&apos;s rules for assistance disclosures. If a requirement is unclear, obtain the applicable policy before submitting the work.</p>
        <p>A formatting tool cannot grant permission to reuse a passage or determine whether an assignment rule was followed. Those questions depend on the source and the governing requirements.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Report the result within its scope</h2>
        <p>Describe the input, rule, and observable output. If you ran only a character scan, report the selected characters found. If you examined only a pasted string, do not imply that file metadata or an account history was inspected.</p>
        <p>This distinction helps an editor trust the cleanup record. It also leaves room for a separate provenance review using suitable evidence when that review is actually required.</p>
      </section>
      <p className="mt-6">For an agreed formatting investigation, the <Link href="/invisible-character-detector">Invisible Character Detector</Link> can record selected characters without establishing provenance.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://arxiv.org/abs/2301.10226" rel="nofollow">A Watermark for Large Language Models</a></li>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/are-ai-watermarks-ethical">Are AI Watermarks Ethical? A Framework for Evaluating Provenance Claims</Link></li>
          <li><Link href="/blog/how-to-remove-chatgpt-watermarks-and-hidden-characters">Removing Hidden Characters from ChatGPT Text with a Change Log</Link></li>
        </ul>
      </nav>
    </article>
  );
}


