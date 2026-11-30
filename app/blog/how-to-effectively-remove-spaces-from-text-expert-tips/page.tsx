import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-effectively-remove-spaces-from-text-expert-tips";
const headline = "Writing Safe Whitespace Rules for Repeated Cleanup Tasks";
const description = "Define a narrow transformation, protect structured content, and verify expected output with a small reusable test fixture.";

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
        <h2>Write the acceptance rule first</h2>
        <p>A useful rule says exactly which characters change and which boundaries stay. For example, collapse runs of two or more ordinary spaces or tabs inside selected prose while retaining line breaks. This is narrower than &apos;remove white space&apos;.</p>
        <p>The sample below implements that rule only. It does not trim edges, replace a non-breaking space, validate Markdown, or determine whether repeated spaces are intentional. Use it on an appropriate selection and inspect the result.</p>
        <pre data-example="javascript"><code>{"const collapseHorizontal = text => text.replace(/[ \\t]{2,}/g, \" \");\nconsole.assert(collapseHorizontal(\"red  fox\\nblue  jay\") === \"red fox\\nblue jay\");\nconsole.assert(collapseHorizontal(\"red\\n\\nfox\") === \"red\\n\\nfox\");"}</code></pre>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Separate formats before processing</h2>
        <p>Keep code blocks, quoted source material, and aligned text out of the prose selection. Python indentation and some Markdown whitespace have structural meaning. A global replacement can pass a visual glance while changing how the content is interpreted.</p>
        <p>Parse CSV before cleaning individual fields. Define field-specific rules because an identifier, postal address, and free-text note can have different requirements. Preserve the raw export and record the transformation applied to each field.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Add an exception fixture</h2>
        <p>Include a paragraph boundary, a non-breaking space, a tab-aligned block, and a meaningful leading space in your test material. Mark which examples should remain unchanged and which belong outside the rule&apos;s input.</p>
        <p>If the expected result is uncertain, stop and ask the content owner or consult the format specification. A test that merely copies the implementation&apos;s output does not establish that the output is correct.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Inspect the destination after transformation</h2>
        <p>Compare a text diff first, then paste the result into the destination editor. Verify that line wrapping, lists, and paragraph spacing meet the task. Code-point correctness and document appearance are separate observations.</p>
        <p>Retain the fixture alongside the rule. When you change the rule, rerun the expected examples and review new differences. Do not expand the replacement to every Unicode whitespace character without understanding their roles in your content.</p>
      </section>
      <p className="mt-6">Compare your narrow rule with the <Link href="/space-remover">Space Remover</Link> only after accounting for the tool&apos;s additional active options.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.rfc-editor.org/rfc/rfc4180" rel="nofollow">RFC 4180 CSV format</a></li>
          <li><a href="https://docs.python.org/3/reference/lexical_analysis.html" rel="nofollow">Python lexical analysis</a></li>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/step-by-step-guide-to-remove-spaces-from-your-text">Remove Spaces Step by Step: Choose Collapse, Trim, or Join</Link></li>
          <li><Link href="/blog/developers-guide-clean-chatgpt-text-before-using-in-code-or-docs">A Developer&apos;s Review of ChatGPT Text Before It Enters Code or Docs</Link></li>
        </ul>
      </nav>
    </article>
  );
}

