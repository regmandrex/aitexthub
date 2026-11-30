import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/future-of-ai-text-cleaning";
const headline = "The Future of AI Text Cleaning: Requirements Worth Building For";
const description = "A design agenda for transparent cleanup tools, covering change previews, multilingual safeguards, format-aware validation, and honest processing disclosures.";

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
        <h2>Treat this as a design agenda</h2>
        <p>This article proposes useful requirements for future cleanup tools. It does not predict a release schedule or claim that these features already exist on this site. Evaluate each proposal against the work your users actually need to complete.</p>
        <p>The central problem is traceability. A polished output box tells a user little about what changed. A tool becomes easier to trust when it explains its operations and lets a reviewer recover the original.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Make every transformation reviewable</h2>
        <p>A useful preview would group changes by rule, display before and after, and let the user accept selected edits. For example, a reviewer could accept repeated-space collapse while keeping a non-breaking space between a number and a unit.</p>
        <p>Rule versions and saved settings would help teams reproduce a result. Changes to a default should be visible in release notes. These are proposed acceptance criteria, not statements about features already implemented here.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Build safeguards around language and format</h2>
        <p>A future tool should distinguish prose from code, identifiers, quotations, and data. The same character can have different consequences in each context. A global replacement needs an explicit scope and a clear undo path.</p>
        <p>Multilingual test fixtures should include meaningful joiners, direction marks, and combining characters. Unicode normalization should have a documented form and purpose. A green status indicator should not stand in for a language review.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Validate the result where it will be used</h2>
        <p>A Markdown workflow benefits from a rendered preview. Structured data benefits from parsing and schema checks. A publishing workflow benefits from a destination preview with headings and links inspected.</p>
        <p>HTML security requires separate treatment from cosmetic text cleanup. An operation that removes selected characters does not establish that arbitrary HTML can be inserted safely. The tool should explain that boundary in terms users can act on.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Disclose processing and measure usefulness</h2>
        <p>Show whether the selected operation runs locally or sends text to a server before submission. Explain the actual retention behavior and available controls based on verified implementation. Different features can have different processing paths.</p>
        <p>Measure whether users complete the intended task and how often they undo a change. Any performance or productivity claim should come from a documented comparison. Better cleanup tools will need evidence about usefulness, rather than a broader collection of reassuring labels.</p>
      </section>
      <p className="mt-6">Review the current <Link href="/ai-text-cleaner">AI Text Cleaner</Link> settings as a concrete starting point. The proposed future capabilities in this article are not a list of implemented features.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://www.unicode.org/reports/tr15/" rel="nofollow">Unicode normalization forms</a></li>
          <li><a href="https://spec.commonmark.org/0.31.2/" rel="nofollow">CommonMark specification</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent" rel="nofollow">MDN textContent</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/ai-content-cleaning-vs-traditional-text-sanitization-for-seo">Text Cleanup, HTML Sanitization, and SEO Review Are Different Jobs</Link></li>
          <li><Link href="/blog/best-tools-to-clean-chatgpt-text-before-publishing">A Practical Tool Stack for Checking AI Text Before Publication</Link></li>
        </ul>
      </nav>
    </article>
  );
}


