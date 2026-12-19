# Build UNMARKED · Editorial website V1

Act as the designer and full-stack engineer. Implement this brief in the open workspace. Inspect existing code, assets, package manager and git status first. Preserve unrelated work. If the folder only contains this brief and assets, scaffold alongside them without overwriting them. Give a short implementation plan, then build, run, inspect and fix the site. Deliver working code and setup instructions. Leave deployment and publication to me.

## Editorial direction

UNMARKED is an independent football magazine at @unmarked360. Its line is “Football through an unmarked lens.” Use the line on About and in the footer. A reader arriving from a social post should immediately find the story, understand one unexpected detail about football and discover a second story worth reading.

Combine timely news with scouting, tactical analysis, football culture and original art. Give even a short news item an angle. For example, a transfer story could explain which teammate gains room to attack. Clearly separate confirmed facts, sourced reports and the writer’s interpretation.

Keep V1 editorial. Exclude live scores, fixtures, standings, match centers, automated football feeds, player databases, comparisons, logins for readers, bookmarks, comments, payments, AI-generated publishing and mobile apps. No placeholder tabs for future features. All statistics in V1 are entered by editors.

## Implementation

Use Next.js App Router, strict TypeScript, Tailwind CSS and Sanity Studio. Use server components by default and isolate interactive controls. Use CSS transitions for small motions. Keep dependencies lean. Target Cloudflare Workers using the supported Next.js adapter. Check current official compatibility docs before choosing versions. Commit a lockfile. Use Sanity for content, Brevo for subscriptions and optional Cloudflare Web Analytics for page views by article path. No second database.

Start with a working credential-free local edition. Build one typed content interface with interchangeable fixture and Sanity adapters. Components should never import fixtures directly. In local development without a CMS, show a discreet “Sample edition” label and disable indexing. Allow explicit sample mode for preview builds. Production must never silently fall back to sample stories. When unconfigured show a clear setup message in development and a safe unpublished state in production. Never mix demos into a real edition.

## Art direction and supplied files

Aim for a football print cover that becomes a fast news index as you scroll. Use striking crops, oversized mixed-case headlines, a clear grid, readable dates and thin rules. Avoid rounded dashboard cards, drop shadows, frosted panels, stock gradients, carousels, decorative pills and generic marketing copy.

- Use public/brand/unmarked-wordmark.svg as the masthead at its native ratio. For dark mode render its silhouette white with a CSS filter. Use public/brand/unmarked-icon-blue.svg for the favicon and unmarked-icon-transparent.svg on dark backgrounds. Preserve the supplied paths. Link the masthead home with an accessible name.
- Define palette tokens for ink #101010, paper #F7F7F5, white #FFFFFF, graphite #292929, silver #A1A1AA and electric blue #1000F5. Use blue for active sections, selected art and links. Use a lighter link color on dark surfaces. Reserve silver for secondary details where contrast passes.
- Self-host /fonts/UnmarkedDisplay-Variable.woff2 with @font-face, normal style, font-weight 400 900 and font-display swap. Use CSS font-weight for interpolation. Preload this one face. The TTF under design is for desktop use only. Keep the license files. Self-host /fonts/geist.ttf for prose and /fonts/geistmono.ttf for stats and metadata.
- Set cover headlines at 900, article titles 800, section titles 700, story cards 600–700 and navigation 500. Start the lead headline at clamp(2.5rem, 5.6vw, 5.75rem), line-height 1.02. Check descenders and accented names. Use 18–20px Geist at 1.6 for article text, about 66 characters wide. Never bake the only copy of a headline into artwork.
- Use a 12-column grid up to 1440px with 24px gaps, collapsing to four columns with 16px margins on phones. Test long headlines and narrow screens. Keep alignment consistent while varying image sizes. Small transitions around 160ms should respect reduced motion.
- For demos make distinct original local SVG illustrations using tactical pitch lines, player movements, halftone textures, geometric silhouettes and editorial numerals. Give each feature its own composition. Supply portrait and landscape crops or focal points. No scraped photography, broken remote images or repeated generic placeholders. Editors must be able to replace artwork without touching code.

## Navigation and pages

Header in order — masthead, News, Analysis, Scouting, Culture, About, search and theme switch. Masthead is Home. Use a compact mobile header with an accessible menu, Escape handling, focus management and close on navigation. Respect system theme on first visit, persist manual choice and prevent theme flash.

### Home /

1. Lead with one editor-selected cover. Desktop uses eight columns for landscape art and four for category, series if present, headline, one-sentence deck and reading time. On mobile show category and title, then art and deck. Make the story easy to open. No welcome splash.
2. Latest — show four recent stories in a compact list with thumbnails, section, headline and date. Keep the first row close to the cover.
3. Under the Radar — a portrait-led scouting feature with player name, position, club and one observation about their play. Open the full report.
4. By the Numbers — a bold number or small accessible graphic with a one-sentence interpretation, units, time period, source and article link.
5. More Stories — a responsive grid taking the next six articles, with a working Load more button if more exist. Keep the reader’s place on back navigation.
6. Newsletter and footer — short invitation, email field, clear consent copy, privacy link, slogan, configured social links, contact and legal links. Hide unset links.

Reserve curated features before filling Latest and More Stories. Deduplicate by article ID. If a pick is absent use the newest eligible published article of that series. Skip empty modules. Keep the page coherent with one, three or twenty stories.

### Sections and discovery

- /news, /analysis, /scouting and /culture share a template with one section heading, a lead story, chronological feed, optional series filter and pagination. Preserve query parameters. A story has one section and optionally one recurring series.
- Use these six series consistently. Under the Radar covers emerging talent. By the Numbers interprets data. The Bigger Picture explains context. In Focus profiles an individual. Off the Ball covers culture and business. The Shortlist groups players around a specific scouting question.
- /search?q= searches published titles, decks, authors, player names, clubs and competitions. Trim and cap input, use parameterized queries, handle accents and case, include a clear action and a useful empty state. Shareable URLs and browser Back must work. No paid search service.
- /author/[slug] shows name, short biography, optional portrait and published work. /about explains the editorial approach, art process, sourcing, corrections and contact. Include /privacy and /terms with editable draft copy clearly flagged for owner review before launch. A branded 404 links home and to search.

### Story /stories/[slug]

Put section, optional series, headline, deck, linked author, publication date, meaningful update date and computed reading time above the body. Render cover art with credit and caption. Support paragraphs, subheads, lists, quotes, links, inline art, pull quotes, stat callouts, simple bar comparisons and scouting notes. Charts need text equivalents, units, sample size where applicable, period and source. Use real HTML text and accessible tables. Make wide figures fit phones.

For scouting, include a compact player snapshot, strengths, limitations, tactical fit and “What to watch next.” For news, allow a short “Why it matters” paragraph. Keep these optional. End with sources, correction note if relevant, native share when supported, copy link with success/error feedback and up to three related stories ranked by shared tags then section and recency. Exclude the current story. Return a real 404 for missing, draft and future stories.

## Editorial workspace

Mount Sanity Studio at /studio with Sanity authentication and project permissions. Keep Studio separate from the public layout and out of search indexes. Provide schemas, validation, sensible previews and desk views for drafts, published posts, authors and homepage curation.

- Article fields — unique slug, title, deck, section, optional series, author reference, publishedAt, optional editedAt, hero with hotspot, alt text, caption and credit, portable text body, source links, optional correction, SEO overrides and social art. Add lightweight tags for players, clubs and competitions. Keep these simple labels.
- Add optional structured scouting snapshot and statistical highlight fields. Reuse these on the homepage. Require a source and period for numerical claims in structured blocks. Validate URLs, image descriptions and required editorial fields.
- Author fields — name, slug, short bio, optional photo and public links. Homepage singleton — cover, scouting pick and data pick. Site settings — contact, socials and editable publication details.
- Support drafts, image uploads and timed visibility. Filter all public queries, search, related items and sitemap to published documents with publishedAt at or before current UTC time. A published document with a future date becomes visible automatically after that time. Explain this workflow to editors. Ensure caching cannot keep scheduled stories hidden indefinitely. Use short revalidation or dynamic reads appropriate for the deployment runtime. Keep privileged tokens server-only. Never expose drafts in client payloads.
- Provide a concise editor guide for creating a contributor, drafting, uploading original art, adding sources, setting timing, publishing, changing cover picks and correcting an article.

## Demo edition

Write at least twelve clearly illustrative stories across all four sections and six series. Give the three featured pieces complete readable bodies, distinct artwork and working related links. Use fictional names and explicitly labelled illustrative data. No invented quotes or attribution to real outlets. Example lead package follows.

- Cover — “The run that made the pass possible.” Draw a winger pulling a fullback wide and reveal the channel a midfielder attacks. Explain the sequence in three frames.
- Scouting — “What a No. 6 sees before the ball arrives.” Use a fictional player profile, one strength, a limitation under pressure and a specific next scouting question.
- Data — “Where did the shots go?” Compare shot locations across two clearly marked sample periods. Show the underlying counts and explain why the sample is limited.

## Integrations and release

Implement POST /api/subscribe with server-side email validation, a honeypot, abuse throttling suitable for Workers and Brevo double opt-in. Keep keys server-only. Handle pending, invalid, duplicate-safe, success and provider failure states. Never log raw email addresses or claim success without a provider response. If credentials are missing, show a disabled preview locally and hide the form in production. Do not send real emails during tests.

Use a single configurable site origin. Treat unmarked.football as a candidate until configured. Include canonical URLs, unique titles, descriptions, Open Graph art, article structured data, sitemap and robots rules. Keep search, Studio and sample previews out of indexes. Enable analytics only with configuration and avoid collecting search terms or personal data. Document how to review article traffic by URL.

Provide .env.example with placeholders, a README with exact install, development, check, build, Workers preview and deployment commands, Sanity setup and allowed origins, Brevo setup, analytics configuration and a prelaunch checklist. Explain which integrations need credentials and any hosting limitations you actually encounter. Never commit secrets, create paid resources or publish externally.

## Verify before handoff

Run formatting, lint, type checks, tests and production build. Exercise local sample mode and the Workers preview if available. Add automated checks for deduplication, draft and future exclusion, search, related articles and newsletter errors. Test the journey from cover to article to author to another story, mobile menu, theme persistence, direct URL refresh and 404.

Inspect actual pages at 375, 768 and 1440px and fix overflow, cropped type, broken images or awkward empty space. Check keyboard access, visible focus, skip link, semantic headings, 44px touch targets, contrast and reduced motion. Verify the browser loads the supplied WOFF2 and renders intermediate weight 550. Reserve image dimensions and prioritize only the lead image. Aim for fast mobile loading.

Finish with a short handoff listing what works, commands run, any failed or unverified checks and the exact remaining owner setup. Do not expand the feature list beyond V1.
