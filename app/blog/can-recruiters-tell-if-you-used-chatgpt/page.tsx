import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/can-recruiters-tell-if-you-used-chatgpt";
const headline = "Can Recruiters Tell If You Used ChatGPT? Review the Application You Submit";
const description = "Prepare a truthful, role-specific application without assuming how an employer detects AI assistance or screens resumes.";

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
        <h2>Use the employer&apos;s stated requirements</h2>
        <p>Read the vacancy, application instructions, and any policy on AI assistance. Employers and roles differ. Without documentation for the specific process, avoid assuming that a recruiter uses a detector or that a particular wording pattern proves AI use.</p>
        <p>Keep the requested format and questions in view while drafting. A polished application can still fail to answer a required question or omit essential information.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Replace generic claims with verifiable details</h2>
        <p>Consider the hypothetical line &apos;I am a highly motivated professional delivering outstanding results.&apos; It supplies little evidence. A stronger statement names a responsibility and an outcome that the applicant can genuinely support.</p>
        <p>Use placeholders while editing, such as &apos;Maintained [actual system] for [verified team or workload].&apos; Fill them from your own records. Do not adopt invented metrics merely because they make a generated bullet sound convincing.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Check consistency across the application</h2>
        <p>Compare the resume, cover letter, form answers, and portfolio. Confirm that dates, role names, tools, and responsibilities agree. Be prepared to explain any listed skill in an interview.</p>
        <p>If an assistant suggests a technology or achievement you did not supply, remove it unless you independently verify it as part of your experience. The review concerns truthfulness and relevance, not a claimed detector score.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Review the exported file</h2>
        <p>Open the exact PDF or document you intend to submit. Check contact details, links, and whether text can be selected in a sensible order. Follow the employer&apos;s format instructions rather than a universal claim about every applicant-tracking system.</p>
        <p>Use permitted assistance accurately and disclose it where requested. No character cleaner can certify that a resume will pass an employer&apos;s screening process.</p>
      </section>
      <p className="mt-6">For a formatting defect in your application text, the <Link href="/invisible-character-detector">Invisible Character Detector</Link> can inspect selected characters. It does not evaluate your suitability for a job.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://careers.harvard.edu/ai-and-our-hiring-process" rel="nofollow">An example employer&apos;s published AI hiring policy</a></li>
          <li><a href="https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps" rel="nofollow">Microsoft PDF export guidance</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/how-to-use-ai-for-resume-without-getting-flagged">Using AI for a Resume: Keep the Facts and Improve the Draft</Link></li>
          <li><Link href="/blog/how-to-humanize-ai-text">How to Humanize AI Text Through Specific, Verifiable Editing</Link></li>
        </ul>
      </nav>
    </article>
  );
}

