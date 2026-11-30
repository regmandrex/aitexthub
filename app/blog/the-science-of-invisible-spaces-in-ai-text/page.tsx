import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/the-science-of-invisible-spaces-in-ai-text";
const headline = "The Science of Invisible Spaces: Characters, Boundaries, and Equivalence";
const description = "Understand why visually similar strings can behave differently by comparing code points, line-breaking roles, and Unicode normalization.";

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
        <h2>A visible gap does not identify its character</h2>
        <p>An ordinary space and a non-breaking space can look similar while carrying different line-breaking behavior. A zero-width space may have no visible width. Inspecting code points is more reliable than judging the glyph alone.</p>
        <p>The constructed JavaScript sample compares these cases directly. Its replacement shows why deleting a separator can join words. If the desired result is &apos;red fox&apos;, replacing with an ordinary space is a different operation from deletion.</p>
        <pre data-example="javascript"><code>{"const ordinary = \"red fox\";\nconst noBreak = \"red\\u00A0fox\";\nconst zeroWidth = \"red\\u200Bfox\";\nconsole.assert(ordinary !== noBreak);\nconsole.assert(zeroWidth.replace(/\\u200B/g, \"\") === \"redfox\");\nconsole.assert(\"e\\u0301\".normalize(\"NFC\") === \"\\u00E9\");"}</code></pre>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Line breaking has a specification</h2>
        <p>Unicode&apos;s line-breaking algorithm defines opportunities and restrictions using character properties and contextual rules. A renderer also makes layout decisions based on available width and higher-level behavior.</p>
        <p>This is why a phrase can behave differently after a non-breaking space is replaced. Evaluate the intended typography before changing the character. A number and unit, for example, may deliberately be kept on the same line by a publication&apos;s style.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Joiners and direction controls deserve separate review</h2>
        <p>Zero-width joiners, non-joiners, and direction marks are not ordinary spaces. They can affect text shaping or ordering. Their presence should prompt a contextual review, especially in multilingual content.</p>
        <p>A fixed-list inspector helps locate selected characters, but its list is not a complete language-validity test. If you do not know whether a control is needed in the passage, preserve it until a competent language review establishes the expected output.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Normalization solves a different problem</h2>
        <p>Unicode normalization provides defined forms for character equivalence. The sample&apos;s final assertion compares a letter-plus-combining-mark representation with its composed equivalent under NFC.</p>
        <p>Compatibility forms can change additional distinctions. Select a form for an explicit requirement and test names, identifiers, and quoted material. Normalization is not a complete substitute for whitespace rules or a document-layout repair.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Measure the property you care about</h2>
        <p>For string matching, compare code points or the application&apos;s specified normalized representation. For wrapping, inspect the rendered line. For data interchange, validate against the receiving schema.</p>
        <p>None of these observations identifies an author or model. Explain the specific representation and behavior in your report so another reader can reproduce the result without inferring a provenance claim.</p>
      </section>
      <p className="mt-6">Compare the constructed strings in the <Link href="/invisible-character-detector">Invisible Character Detector</Link> while keeping wrapping and normalization tests separate.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/reports/tr14/" rel="nofollow">Unicode line breaking</a></li>
          <li><a href="https://www.unicode.org/charts/PDF/U2000.pdf" rel="nofollow">Unicode General Punctuation code chart</a></li>
          <li><a href="https://www.unicode.org/reports/tr15/" rel="nofollow">Unicode normalization forms</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/normalize" rel="nofollow">MDN String.normalize</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/invisible-characters-in-chatgpt-text">Invisible Characters in ChatGPT Text: A Practical Character Inventory</Link></li>
          <li><Link href="/blog/how-to-effectively-remove-spaces-from-text-expert-tips">Writing Safe Whitespace Rules for Repeated Cleanup Tasks</Link></li>
        </ul>
      </nav>
    </article>
  );
}


