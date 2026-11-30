import { externalLinkRel } from '@/lib/external-links';
import Link from 'next/link';

type BlogCardProps = {
  title: string;
  description: string;
  href: string;
  date?: string;
};

export default function BlogCard({ title, description, href, date }: BlogCardProps) {
  return (
    <Link
      href={href} rel={externalLinkRel(href)}
      className="group block border-b border-slate-200 bg-white py-7"
    >
      <div className="flex flex-col gap-2">
        {date ? <span className="text-xs text-slate-500">{date}</span> : null}
        <h2 className="max-w-3xl text-xl font-semibold leading-8 text-slate-900 group-hover:text-teal-700">{title}</h2>
      </div>
      <p className="mt-2 text-sm text-slate-700">{description}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
        Read article
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="h-4 w-4 transition group-hover:translate-x-1"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6-6m6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}
