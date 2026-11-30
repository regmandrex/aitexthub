import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Container from '../../components/Container';
import { buildMeta } from '@/lib/seo-meta';
import RailAd from '../../components/ads/RailAd';

export const metadata: Metadata = buildMeta({
  title: 'AI Text Cleanup Tools Blog - Fix Messy AI Text & Formatting',
  description: 'Guides on cleaning up AI output, fixing formatting issues, and preparing ChatGPT or Gemini text for documents.',
  urlPath: '/blog',
});

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <section>
      <RailAd side="right" />
      <Container className="space-y-6">
        {children}
      </Container>
    </section>
  );
}
