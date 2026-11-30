import { externalLinkRel } from '@/lib/external-links';
import Link from 'next/link';

const links = [
  ['About', '/about'],
  ['Contact', '/contact'],
  ['Blog', '/blog'],
  ['Privacy Policy', '/privacy-policy'],
  ['Cookie Policy', '/cookie-policy'],
  ['Terms of Service', '/terms-of-service'],
  ['Disclaimer', '/disclaimer'],
  ['Refund Policy', '/refund-policy'],
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        <Link href="/" className="font-semibold">AI Text Cleanup Tools</Link>
        <nav aria-label="Footer navigation" className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-600">
          {links.map(([label, href]) => (
            <Link key={href} href={href} rel={externalLinkRel(href)} className="hover:text-teal-700 hover:underline">{label}</Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
