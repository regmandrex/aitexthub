# SEO preservation report

## December 1 external-link policy

All 150 static external web anchors now include nofollow. The 146 unqualified article-reference links were corrected. A shared URL-aware helper qualifies the 20 dynamic links and preserves existing rel tokens. Same-site navigation, canonical URLs, resource links, article slugs, and copied tool output retain their existing behavior.

Markdown, SVG, and text-to-HTML previews qualify rendered external anchors, including SVG xlink references. Browser checks confirmed external nofollow, preserved internal links, retained sponsored/noopener tokens, and correct handling after preview updates. FAQ examples are now escaped inside JSON-LD so closing-script examples cannot create unintended page anchors. This escaping follows [Next.js JSON-LD guidance](https://nextjs.org/docs/app/guides/json-ld).

`npm run check-links` audits static anchors, dynamic link helpers, and HTML preview callbacks. It is part of prebuild. The source audit covered 966 files with zero violations. All 13 regression tests, the full-project TypeScript check, editorial lint, and encoding checks passed. Ten local response checks passed with no unqualified external anchors or invalid JSON-LD. Production deployment remains unverified.

## November 30 editorial continuation

The 58 remaining flagged blog drafts were substantively revised. All 68 existing article slugs and route files remain. Titles and descriptions now describe the supported scope of each article. Supporting references, relevant tool links, and related guides are present throughout the collection.

The recorded first-publication values were preserved. All 68 substantive article revisions use November 30, 2026 for modification. The date-registry comment now clarifies that first Git additions are recorded repository dates and do not independently verify a production launch.

The final local sweep passed all 68 article responses with HTTP 200, one H1, the expected self-referencing canonical, BlogPosting data, matching headline/description, recorded dates, and a tool link. Both seven-page listings cover all 68 articles. Sitemap and RSS include every article URL. No push, deployment, redirect, or new article route was performed in this continuation. Production SEO remains unverified.

## November 30 editorial update

All 68 blog slugs remain registered and have matching article files. Editorial corrections change selected titles, descriptions, and bodies while preserving their existing URLs. The sitemap source now derives article last-modified dates from the recorded publication/modification date registry. Article RSS publication dates use the same recorded source. Sitemap membership and the canonical host remain unchanged by this editorial pass.

The homepage and blog index now support pagination. The robots rules explicitly allow their page query URLs while retaining the broader query restriction. Earlier notes below describe the initial baseline rather than the current source byte-for-byte.

Baseline commit: `0d9a49f`. The baseline route-file inventory is reproducible with `git ls-tree -r --name-only 0d9a49f -- app`; select paths ending in `/page.tsx`. Registry-backed routes additionally depend on `lib/seo/registry`, `lib/seo/categories`, and `lib/blog-posts.ts` at that commit.

Before and after, the tracked page path list from `git ls-files 'app/**/page.tsx' 'app/page.tsx'` hashed to `5d6d0f87ac051fec1f19fce4962c7d29b4faab62`. This measures the route-file inventory. The changes leave route registries, canonical host, sitemap source, robots source, and redirect mappings intact.

The robots source allows public routes for general crawlers and excludes account, API, and query routes. The sitemap includes registry-backed tools, populated categories, static pages, and blog posts. The production homepage was reachable through web inspection. The production robots request was inconclusive, and live sitemap coverage, canonical responses, and Search Console index counts require verification.

Before deployment, export the production sitemap and Search Console indexed URL list. Compare sitemap membership and sample status codes, canonicals, and indexability across each route family after deployment. Check legacy redirects separately.
