import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-5 px-5 py-5 md:px-8">
        <Link href="/" aria-label="AI Text Cleanup Tools home">
          <img src="/brand/ai-text-cleanup-tools-wordmark.png" alt="AI Text Cleanup Tools" width={220} height={48} className="h-10 w-auto max-w-[220px] object-contain" />
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap gap-5 text-sm font-medium text-slate-700">
          <Link href="/">Home</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
