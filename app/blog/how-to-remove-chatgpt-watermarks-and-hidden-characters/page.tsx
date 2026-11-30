import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-remove-chatgpt-watermarks-and-hidden-characters";
const headline = "Removing Hidden Characters from ChatGPT Text with a Change Log";
const description = "Use an exact character inventory and a minimal replacement record to repair a working copy while preserving the original and its attribution.";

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
        <h2>Define the output you need</h2>
        <p>For a publishing paragraph, you may want ordinary word spacing and retained paragraph boundaries. For an identifier, you may need an exact schema-defined value. Write that requirement before choosing a cleanup rule.</p>
        <p>Save the unchanged input with its source attribution. If the material is part of an investigation or a disputed submission, preserve the relevant file and history before making a separate working copy.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Create a character inventory</h2>
        <p>Inspect the affected span and record the selected code points found. This site&apos;s character inspector covers a defined list and produces marked output. It does not inspect every possible character or determine who wrote the passage.</p>
        <p>A byte-order mark also needs context. Unicode documents its role in encoded data, while a copied character inside a string is a different observation. Do not infer a file&apos;s complete encoding history from one pasted span.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Write a precise change record</h2>
        <p>Constructed record — &apos;Working copy, paragraph two, replaced two U+00A0 characters with U+0020 because ordinary wrapping is required.&apos; This identifies a reason and an operation that another reviewer can reproduce.</p>
        <p>Another valid decision is to keep a reported character. For a quantity and unit that should remain together, a non-breaking space may be intentional. A useful inventory includes retained exceptions as well as replacements.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Compare the resulting behavior</h2>
        <p>Inspect the text and repeat the original failing action, such as searching a term or wrapping a phrase. Confirm that words have not been joined and that quotations, names, and punctuation remain accurate.</p>
        <p>Avoid broadening a replacement merely to obtain a zero count. A meaningful character should not be removed just because the interface can detect it. Escalate unfamiliar language controls for review.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Describe the outcome without a provenance promise</h2>
        <p>Report the input, inspected set, selected rules, and observed result. A character cleanup does not test a statistical watermark scheme or certify the absence of one.</p>
        <p>Keep the record beside the publication draft where practical. It gives an editor evidence about the formatting changes while leaving attribution, permissions, and factual quality available for their own review.</p>
      </section>
      <p className="mt-6">Use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> to prepare the defined-list inventory for your change log.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
          <li><a href="https://www.unicode.org/faq/utf_bom.html" rel="nofollow">Unicode byte-order mark FAQ</a></li>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/remove-hidden-ai-watermarks-guide">A Minimal-Change Guide to Hidden Characters in AI Text</Link></li>
          <li><Link href="/blog/why-ai-watermarks-matter-and-how-to-clean-chatgpt-text-safely">Why Watermark Claims Matter When Cleaning AI-Assisted Text</Link></li>
        </ul>
      </nav>
    </article>
  );
}


