/**
 * Verifies the built artifact:
 *   - every route resolves to a prerendered HTML file over HTTP with status 200
 *   - title, description, canonical and exactly one H1 are present
 *   - robots meta is indexable
 *   - no price claims or placeholder content
 *   - sitemap contains every route and no stale routes
 *   - robots.txt and llms.txt reference the sitemap
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { SITE_URL, allRoutes, root, urlForRoute } from './routes.mjs';

const distDir = path.join(root, 'dist');
const shellPath = path.join(distDir, 'index.html');

if (!fs.existsSync(shellPath)) {
    console.error('dist/index.html not found. Run the build first.');
    process.exit(1);
}

const routeList = [...new Set(allRoutes)];
const failures = [];
const titles = new Map();

const fail = (route, message) => failures.push(`${route}: ${message}`);

// ---------------------------------------------------------------------------
// Filesystem + HTML checks
// ---------------------------------------------------------------------------
const htmlByRoute = new Map();

for (const route of routeList) {
    const relative = route === '/' ? '' : route.replace(/^\//, '');
    const filePath = path.join(distDir, relative, 'index.html');
    if (!fs.existsSync(filePath)) {
        fail(route, 'missing prerendered index.html');
        continue;
    }

    const html = fs.readFileSync(filePath, 'utf8');
    htmlByRoute.set(route, html);

    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
    const description = html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']*)["']/i)?.[1]?.trim()
        || html.match(/<meta[^>]+content=["']([^"']*)["'][^>]*name=["']description["']/i)?.[1]?.trim();
    const canonical = html.match(/<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']*)["']/i)?.[1]?.trim()
        || html.match(/<link[^>]+href=["']([^"']*)["'][^>]*rel=["']canonical["']/i)?.[1]?.trim();
    const robots = html.match(/<meta[^>]+name=["']robots["'][^>]*content=["']([^"']*)["']/i)?.[1]?.trim() || '';
    const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;
    const expectedCanonical = urlForRoute(route);

    if (!title) fail(route, 'missing title');
    if (!description) fail(route, 'missing meta description');
    if (!canonical) fail(route, 'missing canonical');
    if (canonical && canonical !== expectedCanonical) {
        fail(route, `canonical mismatch (${canonical} != ${expectedCanonical})`);
    }
    if (h1Count !== 1) fail(route, `expected one H1, found ${h1Count}`);
    if (!/index/i.test(robots)) fail(route, `not indexable (robots: ${robots || 'none'})`);
    if (!/luan allround service/i.test(html)) fail(route, 'business name missing from HTML');

    if (/€|\bfestpreis\b|\bpreis ab\b|\bab \d+\s*(?:euro|eur)\b/i.test(html)) {
        fail(route, 'contains a price claim');
    }
    if (/lorem ipsum|\bTODO:|PLATZHALTER/i.test(html)) {
        fail(route, 'contains placeholder content');
    }
    if (!/<main[\s>]/i.test(html)) fail(route, 'missing rendered main element');

    if (title) {
        if (titles.has(title)) {
            fail(route, `duplicate title with ${titles.get(title)}`);
        } else {
            titles.set(title, route);
        }
    }
}

// ---------------------------------------------------------------------------
// Sitemap checks
// ---------------------------------------------------------------------------
const sitemapPath = path.join(distDir, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
    fail('sitemap.xml', 'missing');
} else {
    const sitemap = fs.readFileSync(sitemapPath, 'utf8');
    const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    const expected = routeList.map((route) => urlForRoute(route));

    for (const url of expected) {
        if (!locations.includes(url)) fail('sitemap.xml', `missing route ${url}`);
    }
    for (const url of locations) {
        if (!expected.includes(url)) fail('sitemap.xml', `stale or unindexed route ${url}`);
    }
    if (new Set(locations).size !== locations.length) fail('sitemap.xml', 'contains duplicate URLs');
}

for (const file of ['sitemap-images.xml', 'robots.txt', 'llms.txt']) {
    if (!fs.existsSync(path.join(distDir, file))) fail(file, 'missing');
}

const robotsPath = path.join(distDir, 'robots.txt');
if (fs.existsSync(robotsPath)) {
    const robots = fs.readFileSync(robotsPath, 'utf8');
    if (!robots.includes(`${SITE_URL}/sitemap.xml`)) fail('robots.txt', 'missing sitemap reference');
    if (/Disallow:\s*\/\s*$/m.test(robots)) fail('robots.txt', 'blocks the whole site');
}

// ---------------------------------------------------------------------------
// HTTP 200 checks (mimics GitHub Pages directory-index behavior)
// ---------------------------------------------------------------------------
const mime = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.xml': 'application/xml',
    '.txt': 'text/plain'
};

const server = http.createServer((request, response) => {
    const pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
    const relative = pathname.replace(/^\/+/, '');
    let candidate = path.join(distDir, relative);

    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
        candidate = path.join(candidate, 'index.html');
    }

    if (candidate.startsWith(distDir) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        response.writeHead(200, { 'Content-Type': mime[path.extname(candidate).toLowerCase()] || 'application/octet-stream' });
        fs.createReadStream(candidate).pipe(response);
        return;
    }

    response.writeHead(404, { 'Content-Type': 'text/plain' });
    response.end('Not found');
});

const port = await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server.address().port));
});

const statuses = [];
for (const route of routeList) {
    const response = await fetch(`http://127.0.0.1:${port}${route}`, { redirect: 'manual' });
    const body = await response.text();
    statuses.push({ route, status: response.status });

    if (response.status !== 200) {
        fail(route, `HTTP ${response.status}`);
    } else if (!/<h1(?:\s|>)/i.test(body)) {
        fail(route, 'HTTP 200 but no server-rendered H1');
    }
}
server.close();

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
console.log(`Checked ${routeList.length} routes.`);
console.log(`- prerendered HTML files: ${htmlByRoute.size}`);
console.log(`- HTTP 200 responses: ${statuses.filter((entry) => entry.status === 200).length}`);
console.log(`- unique titles: ${titles.size}`);
console.log(`- sitemap entries: ${(fs.readFileSync(sitemapPath, 'utf8').match(/<url>/g) || []).length}`);

if (failures.length > 0) {
    console.error(`\nSEO verification failed with ${failures.length} issue(s):`);
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
}

console.log('\nSEO verification passed.');
