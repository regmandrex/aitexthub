import BlogListing from '@/components/BlogListing';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/blog-posts';
import { getBlogPage, blogPageHref, type BlogSearchParams } from '@/lib/blog-pagination';
import { buildMeta } from '@/lib/seo-meta';

type Props = { searchParams: Promise<BlogSearchParams> };

export async function generateMetadata({ searchParams }: Props) {
  const page = getBlogPage(await searchParams, blogPosts.length);
  if (page === null) notFound();
  return buildMeta({
    title: page === 1 ? 'AI Text Cleanup Tools' : `AI Text Cleanup Tools - Page ${page}`,
    description: 'Practical guides to AI text, ChatGPT formatting, Unicode characters, and publishing.',
    urlPath: blogPageHref('/', page),
  });
}

export default async function HomePage({ searchParams }: Props) {
  const page = getBlogPage(await searchParams, blogPosts.length);
  if (page === null) notFound();
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-5xl px-5 py-10 md:px-8">
        <BlogListing page={page} basePath="/" />
      </div>
    </div>
  );
}
