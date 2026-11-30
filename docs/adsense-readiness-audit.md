# AdSense readiness audit

## Current editorial snapshot

The November 30 continuation gives all 68 registered articles reviewed source drafts. The homepage and /blog use the same seven-page article listing. Header and footer navigation follow the blog-first layout. All article URLs are retained, and the final local sweep passed the article responses, metadata, dates, canonicals, structured data, and tool links. Pagination, sitemap, and RSS coverage also passed.

See [the editorial report](content-quality-audit.md) for individual dispositions and [the release checklist](adsense-final-checklist.md) for outstanding production, application, privacy, account, and owner checks. These source and local checks do not establish AdSense approval or a production deployment.

## Historical first-pass findings

The notes below record the initial audit before the later homepage and editorial revisions.

The owner's November 29 screenshot identifies Low value content. The fetched production homepage still promotes predicting Turnitin and GPTZero results. Corrected 18 Turnitin and GPTZero listing descriptions in the registry and replaced the homepage's model-family related-tool block with five practical cleanup links. These edits are local pending validation and deployment.

The earlier reported consolidated homepage FAQ is absent in the current checkout. Both legacy FAQ sets remain and need substantive correction. Treat the earlier completion statement as unverified against this checkout. The review remains open across the full collection, particularly external detector claims and repetitive model-specific articles.

This is the first implementation pass. The repository is a Next.js 16 App Router project with 535 page files, including 69 under the blog tree. Dedicated TSX tool and article routes coexist with registry-backed tool and category routes. The blog index and feeds use `lib/blog-posts.ts`. Article bodies are authored in TSX.

## Findings

- High. The production homepage excerpt promotes a Turnitin pass check. The implementation calls the site's AI endpoint and has no Turnitin integration. The tool UI and server prompt now describe a writing review. The existing route, metadata, FAQ, and inbound promotional copy still need individual editorial review.
- High. The cookie and privacy pages described AdSense as active while the current code disables ad rendering. The disclosures now reflect the disabled configuration. Verify live tags, cookies, consent, and account ownership separately.
- High. The blanket production Cache-Control rule allowed shared caching on a broad range of public paths. Removed the custom public rules and retained API no-store. Local development now uses webpack.
- Medium. The public server-rendered header exposed placeholder account data inside a closed drawer. The account drawer now mounts only for authenticated or explicit demo sessions.
- Medium. The cleaner's quote rule matched straight quotes. Corrected it to match curly single and double quotes. The homepage now explicitly distinguishes its browser-based cleaner from server-side review.
- Medium. The shared blog layout rendered an H1 even on article pages. Moved the blog heading and RSS link to the index.

The repository contains auth and subscription routes, analytics injection, disabled ad components, and an existing ads.txt. Runtime payment, email delivery, publisher ownership, consent, mobile interactions, and Core Web Vitals require separate verification.

Sources: [AdSense page readiness](https://support.google.com/adsense/answer/7299563), [site readiness troubleshooting](https://support.google.com/adsense/answer/12176698), and [Google Publisher Policies](https://support.google.com/adsense/answer/10502938).
