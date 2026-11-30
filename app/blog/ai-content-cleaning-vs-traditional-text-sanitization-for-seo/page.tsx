import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/ai-content-cleaning-vs-traditional-text-sanitization-for-seo";
const headline = "Text Cleanup, HTML Sanitization, and SEO Review Are Different Jobs";
const description = "Separate character transformations, safe handling of HTML, and search-quality decisions so one successful check does not stand in for the others.";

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
        <h2>Identify which representation you are handling</h2>
        <p>A plain string, an HTML fragment, and a rendered page have different properties. A repeated space in a string is a character-level observation. An unwanted wrapper element is a markup-level observation. A slow interaction is a runtime observation.</p>
        <p>Choose a check for the representation involved. Removing a selected character does not tell you whether the page contains unsafe markup or whether the article answers a reader&apos;s question.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use a concrete text-handling example</h2>
        <p>Suppose a user submits the literal text &apos;&lt;b&gt;sale&lt;/b&gt;&apos;. A text display should be able to show those characters as text when that is the intended behavior. Parsing them as HTML instead creates an element and changes how the input is interpreted.</p>
        <p>MDN documents textContent for handling text and warns that innerHTML can be an injection surface. Decide whether your feature accepts text or permitted markup, then use an appropriate implementation and security review. Removing invisible characters does not resolve this distinction.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Validate HTML through a security-specific process</h2>
        <p>If the product intentionally accepts rich HTML, define allowed elements and attributes and use a maintained sanitization approach suitable for the environment. Review URLs, event-handling attributes, and insertion paths as part of that design.</p>
        <p>Do not write an ad hoc regular expression and call the result secure. Inspect the actual application boundary and test the relevant cases. This article explains the separation of tasks and does not provide a complete security implementation.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Review search quality at the article level</h2>
        <p>Check whether the page delivers useful information, accurate claims, and an identifiable purpose. Follow Google&apos;s published guidance for generative content and review the actual article rather than its generation label.</p>
        <p>A cleaner cannot certify originality or search-policy compliance. Repeated topic templates and unsupported instructions still require editorial work after the characters are tidy. Use sources, worked examples, and clear limitations to make the article assessable.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Keep the outcomes separate in a release record</h2>
        <p>Record the text rule applied, the security checks performed, and the editorial decision as distinct results. If one check was not done, leave it open. Do not convert a passed spacing fixture into a security or SEO approval.</p>
        <p>This separation makes failures easier to diagnose. A markup issue goes to the rendering or security workflow, while an inaccurate paragraph returns to the editor with the relevant evidence.</p>
      </section>
      <p className="mt-6">The <Link href="/ai-text-cleaner">AI Text Cleaner</Link> performs selected text transformations. Treat HTML handling and article review as separate implementation responsibilities.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent" rel="nofollow">MDN textContent</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML" rel="nofollow">MDN innerHTML security considerations</a></li>
          <li><a href="https://developers.google.com/search/docs/fundamentals/using-gen-ai-content" rel="nofollow">Google guidance on generative content</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/advanced-dom-optimization-for-ai-generated-content">DOM Optimization for Article Pages: Measure the Markup</Link></li>
          <li><Link href="/blog/is-ai-content-bad-for-seo">Is AI Content Bad for SEO? A Practical Quality Review</Link></li>
        </ul>
      </nav>
    </article>
  );
}


