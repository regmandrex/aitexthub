import BlogListing from '@/components/BlogListing';
import { notFound } from 'next/navigation';
import { buildMeta } from '@/lib/seo-meta';
import { blogPosts } from '@/lib/blog-posts';
import { getBlogPage, blogPageHref, type BlogSearchParams } from '@/lib/blog-pagination';

type Props = { searchParams: Promise<BlogSearchParams> };

export async function generateMetadata({ searchParams }: Props) {
  const page = getBlogPage(await searchParams, blogPosts.length);
  if (page === null) notFound();
  return buildMeta({
    title: page === 1 ? 'AI Text Cleaning Blog - AI Text Cleanup Tools Guides & Tips' : `AI Text Cleaning Blog - Page ${page}`,
    description: 'Practical guides for cleaning up AI output, fixing formatting issues, and preparing ChatGPT or Gemini text for documents.',
    urlPath: blogPageHref('/blog', page),
  });
}

export default async function BlogIndexPage({ searchParams }: Props) {
  const page = getBlogPage(await searchParams, blogPosts.length);
  if (page === null) notFound();
  return <BlogListing page={page} basePath="/blog" />;
}


