import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/invisible-markup-impacts-core-web-vitals";
const headline = "Invisible Characters, Hidden Markup, and Core Web Vitals";
const description = "Distinguish Unicode characters from HTML structure and investigate wrapping or performance problems without assuming one causes the other.";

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
        <h2>Identify which layer has the problem</h2>
        <p>An invisible character belongs to the text string. Hidden markup consists of elements or attributes in the document. CSS can hide an element or alter whitespace presentation. These layers interact, but a character scan cannot inspect every part of them.</p>
        <p>For example, U+00A0 can keep two words on the same line. A span can apply styling to those words. Neither observation alone proves that the page has poor loading, responsiveness, or layout stability.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Reproduce a wrapping issue</h2>
        <p>Place &apos;annual report&apos; and a version with a non-breaking space in narrow containers with the same styles. Observe where the line can break. This demonstrates a typography difference without claiming a performance improvement.</p>
        <p>Inspect the original string before replacing anything. In a measurement such as a number and its unit, keeping the pair together may be intentional. A cleanup rule should reflect the document&apos;s needs.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Inspect hidden elements independently</h2>
        <p>Use developer tools to examine the elements inside the article. Check whether duplicate components, rich-text wrappers, or deferred widgets are present. Review why they exist and which styles or scripts depend on them.</p>
        <p>A character such as U+200B can exist inside a single text node. It does not automatically split that node into separate elements. To investigate DOM size, measure the rendered structure. To investigate a character, inspect the string.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Trace the performance symptom</h2>
        <p>Use an appropriate performance recording to investigate the reported symptom. For visible shifts, identify the elements that moved and when. For a slow interaction, inspect event handling and rendering work. For delayed main content, inspect the loading path.</p>
        <p>Do not infer that an invisible character is responsible merely because a scan found one. Change the suspected cause in isolation, repeat the recording, and compare conditions.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Publish a precise correction</h2>
        <p>A reliable issue report records the sample string, relevant markup, viewport, and observed behavior. It states what changed and what evidence supports the result. Keep untested explanations separate from findings.</p>
        <p>Character inspection remains useful for specific wrapping or search problems. It should not be marketed as a complete Core Web Vitals audit. Keep the original article and confirm that the correction preserves meaning and accessibility.</p>
      </section>
      <section className="mt-8 space-y-3">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/faq/utf_bom.html" rel="nofollow">Unicode encoding and byte-order mark FAQ</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent" rel="nofollow">MDN textContent</a></li>
          <li><a href="https://web.dev/articles/vitals" rel="nofollow">Web Vitals</a></li>
        </ul>
      </section>
      <p className="mt-6">The <Link href="/invisible-character-detector">Invisible Character Detector</Link> can inspect a suspected character in a working string. It does not count DOM elements or measure Core Web Vitals.</p>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/advanced-dom-optimization-for-ai-generated-content">DOM Optimization for Article Pages: Measure the Markup</Link></li>
          <li><Link href="/blog/the-science-of-invisible-spaces-in-ai-text">The Science of Invisible Spaces: Characters, Boundaries, and Equivalence</Link></li>
        </ul>
      </nav>
    </article>
  );
}


