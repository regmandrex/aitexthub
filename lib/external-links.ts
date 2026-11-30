const SITE_ORIGIN = 'https://aitextcleanuptools.com';
const SITE_HOSTS = new Set(['aitextcleanuptools.com', 'www.aitextcleanuptools.com']);

export function isExternalLink(href: string): boolean {
  let url: URL;
  try {
    url = new URL(href, SITE_ORIGIN);
  } catch {
    return false;
  }
  return ['http:', 'https:'].includes(url.protocol) && !SITE_HOSTS.has(url.hostname);
}

/** Preserve internal navigation while qualifying every outbound web link. */
export function externalLinkRel(href: string, rel?: string): string | undefined {
  if (!isExternalLink(href)) return rel;
  const tokens = new Set((rel ?? '').toLowerCase().split(/\s+/).filter(Boolean));
  tokens.delete('dofollow');
  tokens.delete('follow');
  tokens.add('nofollow');
  return [...tokens].join(' ');
}

/** Qualify links in interactive previews without changing copied tool output. */
export function nofollowPreviewLinks(container: Element | null): void {
  if (!container) return;
  for (const anchor of container.querySelectorAll('a')) {
    const href = anchor.getAttribute('href')
      ?? anchor.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
    if (!href) continue;
    const rel = externalLinkRel(href, anchor.getAttribute('rel') ?? undefined);
    if (rel !== undefined) anchor.setAttribute('rel', rel);
  }
}
