import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/how-to-use-ai-for-resume-without-getting-flagged";
const headline = "Using AI for a Resume: Keep the Facts and Improve the Draft";
const description = "Turn verified experience into clearer resume bullets, check the exported file, and follow the employer's rules for AI assistance.";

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
        <h2>Build a fact sheet first</h2>
        <p>List the roles, dates, responsibilities, tools, and achievements you can support. Keep uncertain numbers marked as uncertain. Give an assistant this material only when your privacy and workplace obligations allow it.</p>
        <p>Ask for revisions that preserve the facts and identify missing evidence. A request to &apos;make this more impressive&apos; can produce additions you cannot justify.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Work through one bullet</h2>
        <p>For a hypothetical draft, &apos;Helped with reports&apos; is vague. Ask what you actually did: gathered data, checked figures, maintained a template, or presented findings. Then describe that real action in clear language.</p>
        <p>A placeholder revision might read &apos;Checked [report type] against [source] before [actual handoff].&apos; Complete it from your own experience. Keep an outcome only if you can explain how it was measured.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Retain your judgment</h2>
        <p>Compare each generated version with the fact sheet. Check job titles, dates, seniority, numbers, and implied ownership of work. A fluent sentence can quietly turn participation into leadership or a team outcome into an individual claim.</p>
        <p>Use language you can explain naturally in an interview. If a sentence hides what you did behind generic adjectives, revise it for specificity rather than adding more impressive synonyms.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Validate the final format</h2>
        <p>Follow the application&apos;s stated file requirements. Open the exported document and verify links, headings, dates, and reading order. If you identify an actual spacing problem, fix it in a copy and compare the result.</p>
        <p>Do not run a blanket cleaner over a resume merely to affect an imagined AI or ATS score. Meaningful typography and layout can be lost. Follow disclosure requirements and retain a copy of the exact file submitted.</p>
      </section>
      <p className="mt-6">After approving your resume facts, use the <Link href="/invisible-character-detector">Invisible Character Detector</Link> only if the copied text has a character-level problem.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://careerservices.fas.harvard.edu/ai-resumes-and-cover-letters/" rel="nofollow">Harvard career guidance on AI-assisted resumes</a></li>
          <li><a href="https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps" rel="nofollow">Microsoft PDF export guidance</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/can-recruiters-tell-if-you-used-chatgpt">Can Recruiters Tell If You Used ChatGPT? Review the Application You Submit</Link></li>
          <li><Link href="/blog/how-to-make-chatgpt-text-look-human-cleaning-and-rewriting-tips">Cleaning or Rewriting ChatGPT Text: A Worked Editing Example</Link></li>
        </ul>
      </nav>
    </article>
  );
}

