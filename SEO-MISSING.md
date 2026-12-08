# SEO / Indexing Status – Luan Allround Service

Stand: 2026-12-08

## On-site work completed

- Every real route is pre-rendered to static HTML (`dist/<route>/index.html`).
  Search engines receive a complete page with title, meta description, canonical,
  H1 and structured data without having to execute JavaScript.
- 105 indexable routes: 11 static pages, 8 location pages, 6 guides and
  80 service × city pages.
- Sitemap, image sitemap, robots.txt and llms.txt are generated from the same
  route manifest as the pages, so they cannot drift apart.
- Canonical URLs use the trailing-slash form that GitHub Pages serves directly.
- No price claims are published. The testimonial section only shows reviews
  without price wording.
- The GitHub Pages 404 fallback is marked `noindex`.
- `npm run build` fails if a route is missing a title, description, canonical,
  exactly one H1, indexable robots meta, or if the sitemap drifts from the routes.

## Deployment status (2026-12-08)

- Published to the `gh-pages` branch and verified live.
- 105 of 105 routes return HTTP 200 with a prerendered title, description,
  canonical, indexable robots meta and exactly one H1.
- `sitemap.xml`, `sitemap-images.xml`, `robots.txt` and `llms.txt` are live.
- 105 URLs were submitted to IndexNow (Bing/Yandex/Seznam) and accepted.
- Google already shows the home page in its index. The remaining pages are now
  crawlable as static HTML and are waiting for Google's next crawl.
- `npm run verify:live` repeats the full live check at any time.

## Manual steps that still require account access

These cannot be completed by code alone and must be done in the respective
accounts. They do not block crawling, but they speed up indexing.

### Google Search Console

1. Open <https://search.google.com/search-console>.
2. Add the property `luan-allround-service.de` (domain property preferred).
3. Verify ownership (DNS TXT record at the domain provider, or the existing
   Google Analytics property `G-6JQMXK1MN0`).
4. Submit `https://luan-allround-service.de/sitemap.xml`.
5. Use **URL Inspection** for the home page, `/leistungen`, `/standorte` and the
   three strongest service pages, then click **Request indexing**.
6. After 48–72 hours check **Pages** for discovered/indexed counts and fix any
   reported "Crawled – currently not indexed" groups.

Google decides independently whether and when a page is indexed. Requesting
indexing only places the URL in the queue; it is not a guarantee.

### Google Business Profile

- Confirm that the website field is `https://luan-allround-service.de/`.
- Keep name, address, phone and opening hours identical to the website (NAP).
- Add services and service areas (Kuppenheim, Rastatt, Baden-Baden, Karlsruhe,
  Gaggenau, Bischweier, Waldbronn, Landau).
- Post project photos regularly. The Google profile is usually the strongest
  local ranking signal for a business like this.

### Bing Webmaster Tools

1. Open <https://www.bing.com/webmasters>.
2. Add the site and import it from Google Search Console if possible.
3. Submit the sitemap. IndexNow submissions are sent separately after deploy.

### Citations and off-site signals

- Keep the same NAP on MyHammer, Facebook, TikTok and any other directory.
- Add the website link to the Google Business Profile, Facebook and MyHammer.
- Ask satisfied customers for Google reviews; review count and freshness are
  visible ranking factors for local searches.

## Verification commands

```bash
npm run build      # build, prerender, generate SEO files, verify everything
npm run verify     # re-run the verification against dist/
npm run deploy     # publish dist/ to the gh-pages branch
```

## Route inventory

Generated from `data/services.ts`, `data/locations.ts` and `data/blogPosts.ts`.
The current manifest contains 105 URLs. `sitemap.xml` is the authoritative list.
