import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/developers-guide-clean-chatgpt-text-before-using-in-code-or-docs";
const headline = "A Developer's Review of ChatGPT Text Before It Enters Code or Docs";
const description = "Treat generated snippets as untrusted source material, preserve syntax, and validate code, configuration, and Markdown with the tools that understand them.";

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
        <h2>Separate executable material from prose</h2>
        <p>Copy code into a scratch file using the intended language and encoding. Keep explanatory paragraphs in a separate note. Remove a displayed code fence only when you have confirmed that it is a presentation wrapper rather than part of the required data.</p>
        <p>Do not run a general prose cleaner over the snippet. Quote normalization, indentation changes, dash replacement, and deletion of joiners can alter a program or a literal value. Review the proposed change in a diff.</p>
        <pre data-example="javascript"><code>{"const input = \"order\\u200BId\";\nconsole.log(Array.from(input, (character, index) => ({\n  index,\n  point: character.codePointAt(0).toString(16).toUpperCase()\n})));\nconsole.assert(Array.from(input)[5] === \"\\u200B\");"}</code></pre>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Make suspicious characters visible</h2>
        <p>If an identifier looks correct but fails to match, inspect code points around the exact location. The JavaScript example below uses a constructed zero-width-space input and reports its index and hexadecimal value without modifying the string.</p>
        <p>Use inspection to find a candidate cause, then verify it against the language and data requirements. An invisible character inside a string literal can be intentional test data. Delete only the demonstrated defect.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Validate according to the format</h2>
        <p>For Python, check indentation and parse the file before executing it in an appropriate isolated test environment. For configuration, use the actual parser and application schema. Syntax validity alone does not show that a configuration has the intended effect.</p>
        <p>For CSV, parse records and fields before applying field-level transformations. Preserve quoted newlines and delimiters. Keep the original export and compare row counts and representative values after serialization.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Preview documentation as rendered output</h2>
        <p>Render Markdown and inspect lists, nested blocks, links, and code. Removing trailing spaces or leading indentation can change the rendered result under Markdown rules. Check the rendered document as well as its source diff.</p>
        <p>Copy code from the rendered page back into a scratch file and run the relevant validation. This catches display wrappers or escaping mistakes that a source-file check can miss. Do not put credentials or production data in public examples.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Record what the checks establish</h2>
        <p>List the parser, tests, or preview you actually ran. Distinguish a passing syntax check from a passing integration test. If the code touches files, accounts, or networks, review those effects before execution.</p>
        <p>A character scan is a debugging aid. It cannot certify security, correctness, licensing, or the origin of a snippet. Those require their own evidence and review.</p>
      </section>
      <p className="mt-6">The <Link href="/invisible-character-detector">Invisible Character Detector</Link> can help locate selected characters in a scratch sample. Review any edit with the language&apos;s own tools.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://docs.python.org/3/reference/lexical_analysis.html" rel="nofollow">Python lexical analysis</a></li>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
          <li><a href="https://www.rfc-editor.org/rfc/rfc4180" rel="nofollow">RFC 4180 CSV format</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-effectively-remove-spaces-from-text-expert-tips">Writing Safe Whitespace Rules for Repeated Cleanup Tasks</Link></li>
          <li><Link href="/blog/the-science-of-invisible-spaces-in-ai-text">The Science of Invisible Spaces: Characters, Boundaries, and Equivalence</Link></li>
        </ul>
      </nav>
    </article>
  );
}


