/**
 * Verifies the live GitHub Pages deployment end to end.
 * Run after `npm run deploy` has finished and Pages has published:
 *   node scripts/verify-live.mjs
 */
import { SITE_URL, allRoutes, urlForRoute } from './routes.mjs';

const failures = [];
const fetched = [];
const titles = new Map();

const fail = (route, message) => failures.push(`${route}: ${message}`);

const check = async (route) => {
    const url = urlForRoute(route);
    const response = await fetch(url, { redirect: 'manual' });
    const body = response.status === 200 ? await response.text() : '';

    fetched.push({ route, status: response.status });

    if (response.status !== 200) {
        fail(route, `HTTP ${response.status}`);
        return;
    }

    const title = body.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
    const description = body.match(/name="description"\s+content="([^"]*)"/)?.[1]?.trim();
    const canonical = body.match(/rel="canonical"\s+href="([^"]*)"/)?.[1]?.trim();
    const robots = body.match(/name="robots"\s+content="([^"]*)"/)?.[1]?.trim() || '';
    const h1Count = (body.match(/<h1(?:\s|>)/gi) || []).length;

    if (!title) fail(route, 'missing title');
    if (!description) fail(route, 'missing description');
    if (!canonical) fail(route, 'missing canonical');
    if (canonical && canonical !== url) fail(route, `canonical mismatch (${canonical})`);
    if (h1Count !== 1) fail(route, `expected one H1, found ${h1Count}`);
    if (!/index/i.test(robots)) fail(route, `not indexable (${robots || 'none'})`);
    if (!/<main[\s>]/i.test(body)) fail(route, 'missing rendered main element');
    if (/€|\bfestpreis|\bpreis ab\b|\bab \d+\s*(?:euro|eur)\b|100\s?%\s*kostenlos/i.test(body)) {
        fail(route, 'contains a price or free-price claim');
    }

    if (title) {
        if (titles.has(title)) fail(route, `duplicate title with ${titles.get(title)}`);
        titles.set(title, route);
    }
};

const concurrency = 5;
for (let index = 0; index < allRoutes.length; index += concurrency) {
    await Promise.all(allRoutes.slice(index, index + concurrency).map(check));
}

// Discovery files
const sitemap = await fetch(`${SITE_URL}/sitemap.xml`).then((response) => response.text());
const sitemapLocations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
for (const route of allRoutes) {
    if (!sitemapLocations.includes(urlForRoute(route))) fail('sitemap.xml', `missing ${urlForRoute(route)}`);
}

for (const file of ['/sitemap-images.xml', '/robots.txt', '/llms.txt']) {
    const response = await fetch(SITE_URL + file);
    if (response.status !== 200) fail(file, `HTTP ${response.status}`);
}

console.log(`Live check: ${allRoutes.length} routes`);
console.log(`- HTTP 200: ${fetched.filter((entry) => entry.status === 200).length}`);
console.log(`- unique titles: ${titles.size}`);
console.log(`- sitemap entries: ${sitemapLocations.length}`);

if (failures.length > 0) {
    console.error(`\nLive verification failed with ${failures.length} issue(s):`);
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
}

console.log('\nLive verification passed.');
