# UNMARKED

Brand presence website, V1. Local development works without CMS, newsletter or analytics credentials.

## Requirements

- Node.js 22.21 or later
- npm

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The public site is a brand presence page: video hero, vision, About and footer.

Useful routes:

- `/` hero, vision, About and contact
- `/privacy`, `/terms`, `/credits`
- `/studio` editorial workspace, for later publishing

Magazine, search, CMS and newsletter source files remain in the repository for later versions. Public news, search, story, author and about URLs redirect to `/`.

## Checks

```bash
npm run format
npm run lint
npm run typecheck
npm run test
npm run build
npm run check
```

## Production build and Workers preview

```bash
npm run build
npm run preview
```

`npm run preview` builds with OpenNext and serves the app in the local Workers runtime. The landing page does not depend on Sanity. Magazine adapters still use content mode if those routes are restored. To preview a sample magazine edition on Workers later, build and run with the sample mode available at both build time and runtime:

```bash
UNMARKED_CONTENT_MODE=sample npm run build
npx opennextjs-cloudflare preview -- --var UNMARKED_CONTENT_MODE:sample
```

Deployment is left to the owner:

```bash
npm run deploy
```

Do not deploy until Sanity, the site origin and any newsletter settings are ready.

## Content modes

| Situation                                      | Behaviour                                |
| ---------------------------------------------- | ---------------------------------------- |
| Local development, no Sanity                   | Sample edition                           |
| `UNMARKED_CONTENT_MODE=sample`                 | Sample edition, including preview builds |
| Sanity project configured                      | Live edition from Sanity                 |
| Production, no Sanity, no explicit sample mode | Safe unpublished state                   |

Production never silently falls back to sample stories.

## Sanity setup

1. Create a Sanity project and dataset. This repository does not create paid resources.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET` and `NEXT_PUBLIC_SITE_URL`.
3. Set `UNMARKED_CONTENT_MODE=sanity` when you want the live adapter.
4. In the Sanity project, add CORS origins for `http://localhost:3000` and the eventual site origin, with credentials allowed for Studio.
5. Open `/studio`, sign in, and create Site settings, Homepage, authors and articles.

Keep `SANITY_API_READ_TOKEN` server-only if you add one. Public queries use the published perspective and hide drafts and future `publishedAt` values.

Studio authentication and project permissions are handled by Sanity. `/studio` is excluded from the public layout and from search indexes.

See [EDITORS.md](./EDITORS.md) for the desk workflow, including scheduled publishing.

## Brevo setup

Subscriptions use Brevo double opt-in. Set all of:

- `BREVO_API_KEY`
- `BREVO_LIST_ID`
- `BREVO_DOI_TEMPLATE_ID`

The DOI template should include the confirmation link. After confirmation, Brevo redirects to `/#newsletter`.

If these values are missing, the landing page still shows the newsletter form in a disabled preview state. Tests never send real email.

`POST /api/subscribe` validates the email, checks consent, rejects a honeypot field, and applies a short in-memory throttle. Worker isolates do not share that memory, so add a Cloudflare rate-limit rule before a public launch if you need a global cap.

## Analytics

Set `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` to the Cloudflare Web Analytics site token to load the beacon after a visitor accepts all cookies. Leave it blank to disable analytics.

Review article traffic in Cloudflare Web Analytics by page URL, for example `/stories/the-run-that-made-the-pass-possible`. Search pages and Studio are excluded from the beacon.

## Site origin

Set `NEXT_PUBLIC_SITE_URL` to the canonical origin. `https://unmarked.football` is a candidate until you configure the live domain.

## Hosting notes

- The supported Cloudflare path used here is Next.js 16.5 with the OpenNext adapter. Cloudflare currently recommends vinext for new Next.js apps, but Sanity Studio embedding and `next-sanity` are documented against official Next.js, and vinext still has an open `next-sanity` export-condition gap.
- Wrangler 4.160.1 in this install ships a workerd binary whose newest supported compatibility date is `2026-11-17`. The Worker config uses that date so local preview can start. Raise it after upgrading Wrangler if a later runtime supports a newer date.
- OpenNext incremental cache on Workers normally uses R2. This V1 setup does not create an R2 bucket. Public pages use a 60-second revalidation window and request-time published filters so scheduled stories are not held behind a long cache.
- Several public routes prerender at build time. Put Sanity project IDs, the site origin and `UNMARKED_CONTENT_MODE` in the build environment, not only at runtime.
- Cloudflare Images binding is omitted. Local SVG art and Sanity CDN images do not require it.

## Prelaunch checklist

- [ ] Owner has reviewed `/privacy` and `/terms`
- [ ] `NEXT_PUBLIC_SITE_URL` is the live origin
- [ ] Landing page explains the brand and newsletter
- [ ] Brevo DOI list and template send a confirmation email
- [ ] Newsletter form is live only after Brevo is configured
- [ ] Analytics token is set only if you want page-view counts
- [ ] Favicon, wordmark and fonts load
- [ ] 404, sitemap and robots behave as intended
- [ ] Magazine routes stay redirected until reporting pages return
