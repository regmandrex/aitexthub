import Link from 'next/link';
import { buildArticleMeta } from '@/lib/seo-meta';
import { JsonLd } from '@/components/JsonLd';
import { blogPostingSchema } from '@/lib/schema/blog';

const urlPath = "/blog/clean-my-computer-with-chatgpt";
const headline = "How to Clean Your Computer With ChatGPT: A Careful Windows Workflow";
const description = "Use an assistant to organize a Windows storage investigation, verify advice against official documentation, and keep deletion decisions under your control.";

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
        <h2>Define the symptom before deleting files</h2>
        <p>Write down the Windows version, the drive with low free space, and the task that feels slow. A full drive, a busy application, and a startup delay are different observations. One Task Manager reading cannot identify the cause of all three.</p>
        <p>An assistant can help interpret information you supply. Its access depends on the actual product, connected tools, and permissions. Check those permissions before assuming that it can inspect or change your computer.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Use a report-only prompt</h2>
        <p>A useful prompt asks for an investigation plan and the evidence each step would collect. For example, describe your free space and the affected task, then ask, &apos;What should I measure before making a change? Separate observations from hypotheses.&apos;</p>
        <p>If the assistant has local tools, request a report of selected directories and their sizes first. Specify that it should not delete, move, disable, or install anything during discovery. Review exact paths and exclude system locations before considering an action.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Prefer the operating system&apos;s supported controls</h2>
        <p>Microsoft documents Windows storage cleanup through settings and system tools. Read the current instructions for your version and review the categories offered. Understand what each category removes, especially downloads, previous installations, or files you may still need.</p>
        <p>Storage cleanup is intended to reclaim space. It does not diagnose every performance problem. If an application remains slow afterward, collect evidence about that application rather than repeating deletions.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Protect the data that matters</h2>
        <p>Make a current backup of irreplaceable files before deletion or major changes. Confirm that the backup can be accessed. A restore point protects different aspects of the system and is not a replacement for a file backup.</p>
        <p>Do not approve a recursive deletion based on a vague folder description. Review the resolved paths, what created the data, and whether you need it. For an automated script, require a dry run and inspect its output before authorizing the exact action.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Challenge confident advice</h2>
        <p>Ask the assistant for the official reference behind a specific command or settings change. Check that it applies to your operating-system version. An explanation that sounds plausible can still point at the wrong path.</p>
        <p>Leave services, drivers, registry settings, recovery data, and system directories alone unless a verified repair requires a specific change. A generic promise of a faster computer is insufficient evidence for modifying them.</p>
      </section>
      <section className="mt-8 space-y-4">
        <h2>Measure the result and stop</h2>
        <p>After an authorized change, compare free space and the original symptom under similar conditions. Record what changed. If the symptom remains, revisit the diagnosis instead of assuming that more cleaning will help.</p>
        <p>This is a computer-maintenance workflow. If your problem is the formatting of text copied from ChatGPT, inspect that text separately. Clearing system storage does not remove characters from a draft.</p>
      </section>
      <p className="mt-6">If the problem is copied text rather than disk storage, inspect the working sample with the <Link href="/invisible-character-detector">Invisible Character Detector</Link> before changing characters.</p>
      <section className="mt-8">
        <h2>References</h2>
        <ul>
          <li><a href="https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/free-up-drive-space-in-windows" rel="nofollow">Microsoft storage cleanup</a></li>
        </ul>
      </section>
      <nav aria-label="Related guides" className="mt-8 border-t border-slate-200 pt-5">
        <h2>Related Reading</h2>
        <ul>
          <li><Link href="/blog/the-hidden-risks-of-copying-chatgpt-text">Copying ChatGPT Text into Word or Docs: What to Check</Link></li>
          <li><Link href="/blog/how-to-clean-chatgpt-text">How to Clean ChatGPT Text: A First-Pass Method</Link></li>
        </ul>
      </nav>
    </article>
  );
}
