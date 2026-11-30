import { externalLinkRel } from '@/lib/external-links';
import Link from 'next/link';
import BlogCard from './BlogCard';
import { blogPosts } from '@/lib/blog-posts';
import { BLOG_PAGE_SIZE, blogPageHref } from '@/lib/blog-pagination';

export default function BlogListing({ page, basePath }: { page: number; basePath: string }) {
  const totalPages = Math.max(1, Math.ceil(blogPosts.length / BLOG_PAGE_SIZE));
  const offset = (page - 1) * BLOG_PAGE_SIZE;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-3xl font-semibold text-slate-900">AI Text Cleanup Tools</h1>
          <Link href="/rss.xml" className="text-sm font-medium text-slate-600 hover:underline">RSS feed</Link>
        </div>
        <p>Practical guides for cleaning AI text, fixing spacing, and preserving formatting across editors.</p>
      </header>
      <div className="grid gap-4">
        {blogPosts.slice(offset, offset + BLOG_PAGE_SIZE).map((post) => (
          <BlogCard key={post.slug} href={`/blog/${post.slug}`} title={post.title} description={post.description} date={post.date} />
        ))}
      </div>
      <nav aria-label="Article pagination" className="flex flex-wrap items-center justify-center gap-2 py-6 text-sm">
        {page > 1 && <Link href={blogPageHref(basePath, page - 1)} rel={externalLinkRel(blogPageHref(basePath, page - 1))} className="px-3 py-2 hover:underline">Previous</Link>}
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
          <Link
            key={number}
            href={blogPageHref(basePath, number)} rel={externalLinkRel(blogPageHref(basePath, number))}
            aria-label={`Page ${number}`}
            aria-current={page === number ? 'page' : undefined}
            className={`inline-flex h-10 min-w-10 items-center justify-center rounded border px-2 ${page === number ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-200 text-slate-700 hover:bg-slate-50'}`}
          >
            {number}
          </Link>
        ))}
        {page < totalPages && <Link href={blogPageHref(basePath, page + 1)} rel={externalLinkRel(blogPageHref(basePath, page + 1))} className="px-3 py-2 hover:underline">Next</Link>}
      </nav>
      <p className="pb-6 text-center text-xs text-slate-500">Page {page} of {totalPages}</p>
    </div>
  );
}
