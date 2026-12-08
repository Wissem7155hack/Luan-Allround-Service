/**
 * Prerenders every real route of the site into static HTML.
 *
 * - Serves the freshly built dist/ shell locally.
 * - Loads each route in a headless Chromium (Edge/Chrome).
 * - Waits until React has rendered and Helmet has written title/meta/canonical.
 * - Writes dist/<route>/index.html with the fully rendered markup.
 *
 * If no Chromium binary is available the step is skipped with a warning so the
 * build still succeeds on hosts without a browser (for example Vercel).
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { allRoutes } from './routes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const shellPath = path.join(distDir, 'index.html');

if (!fs.existsSync(shellPath)) {
    console.error('dist/index.html not found. Run "vite build" first.');
    process.exit(1);
}

const uniqueRoutes = [...new Set(allRoutes)];
const shellHtml = fs.readFileSync(shellPath, 'utf8');

// ---------------------------------------------------------------------------
// Static server with SPA fallback. Document requests always receive the
// original shell so every route renders through React, never a stale
// prerendered file from the same run.
// ---------------------------------------------------------------------------
const mimeTypes = {
    '.css': 'text/css; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.jfif': 'image/jpeg'
};

const server = http.createServer((request, response) => {
    let pathname;
    try {
        pathname = decodeURIComponent(new URL(request.url || '/', 'http://localhost').pathname);
    } catch {
        response.writeHead(400);
        response.end('Bad request');
        return;
    }

    const relative = pathname.replace(/^\/+/, '');
    const candidate = path.join(distDir, relative);

    if (candidate.startsWith(distDir) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        const extension = path.extname(candidate).toLowerCase();
        response.writeHead(200, {
            'Content-Type': mimeTypes[extension] || 'application/octet-stream',
            'Cache-Control': 'no-store'
        });
        fs.createReadStream(candidate).pipe(response);
        return;
    }

    if (!path.extname(pathname)) {
        response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
        response.end(shellHtml);
        return;
    }

    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
});

const listen = () =>
    new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', () => resolve(server.address().port));
    });

// ---------------------------------------------------------------------------
// Browser discovery
// ---------------------------------------------------------------------------
const browserCandidates = [
    process.env.CHROME_PATH,
    process.env.PUPPETEER_EXECUTABLE_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
].filter(Boolean);

const executablePath = browserCandidates.find((candidate) => {
    try {
        return fs.existsSync(candidate);
    } catch {
        return false;
    }
});

if (!executablePath) {
    console.warn('No Chromium browser found. Skipping prerender; dist remains a client-rendered SPA.');
    process.exit(0);
}

const port = await listen();
const baseUrl = `http://127.0.0.1:${port}`;
const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        '--disable-dev-shm-usage'
    ]
});

const waitForRender = async (page) => {
    await page.waitForFunction(
        () => {
            const rootElement = document.getElementById('root');
            const heading = document.querySelector('h1');
            const description = document.querySelector('meta[name="description"]');
            return Boolean(
                rootElement &&
                rootElement.children.length > 0 &&
                heading &&
                description &&
                description.getAttribute('content') &&
                document.title.trim()
            );
        },
        { timeout: 45000, polling: 200 }
    );
    // Give Helmet one paint cycle to finish writing head tags.
    await new Promise((resolve) => setTimeout(resolve, 150));
};

const renderRoute = async (page, route) => {
    await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await waitForRender(page);

    const meta = await page.evaluate(() => {
        const canonicalElement = document.querySelector('link[rel="canonical"]');
        return {
            title: document.title,
            description: document.querySelector('meta[name="description"]')?.getAttribute('content') || '',
            canonical: canonicalElement ? canonicalElement.getAttribute('href') : '',
            h1Count: document.querySelectorAll('h1').length,
            robots: document.querySelector('meta[name="robots"]')?.getAttribute('content') || ''
        };
    });

    const relativeRoute = route === '/' ? '' : route.replace(/^\//, '');
    const outputPath = path.join(distDir, relativeRoute, 'index.html');
    const html = await page.evaluate(() => `<!DOCTYPE html>\n${document.documentElement.outerHTML}`);

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, html, 'utf8');

    const problems = [];
    if (!meta.title) problems.push('missing title');
    if (!meta.description) problems.push('missing description');
    if (!meta.canonical) problems.push('missing canonical');
    if (meta.h1Count !== 1) problems.push(`expected exactly one h1, found ${meta.h1Count}`);
    if (!/index/i.test(meta.robots)) problems.push(`robots is not indexable (${meta.robots || 'none'})`);

    if (problems.length > 0) {
        throw new Error(`${route}: ${problems.join(', ')}`);
    }

    return `${route} -> ${path.relative(root, outputPath)} | ${meta.title}`;
};

const concurrency = Math.max(2, Math.min(6, Number(process.env.PRERENDER_CONCURRENCY) || 3));
const queue = [...uniqueRoutes];
const attempts = new Map();
const failures = [];
let completed = 0;

const worker = async () => {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 1000 });
    await page.setRequestInterception(true);
    page.on('request', (request) => {
        const url = request.url();
        if (/googletagmanager|google-analytics|doubleclick|hotjar|facebook\.net|icons8\.com|unsplash\.com|fonts\.gstatic\.com/i.test(url)) {
            request.abort();
        } else {
            request.continue();
        }
    });

    try {
        while (queue.length > 0) {
            const route = queue.shift();
            try {
                const line = await renderRoute(page, route);
                completed += 1;
                console.log(`[${completed}/${uniqueRoutes.length}] ${line}`);
            } catch (error) {
                const tried = (attempts.get(route) || 0) + 1;
                attempts.set(route, tried);
                if (tried < 3) {
                    console.warn(`Retry ${tried}/2 ${route}: ${error.message}`);
                    queue.push(route);
                } else {
                    failures.push({ route, message: error.message });
                    console.error(`FAILED ${route}: ${error.message}`);
                }
            }
        }
    } finally {
        await page.close().catch(() => {});
    }
};

try {
    await Promise.all(Array.from({ length: concurrency }, worker));
} finally {
    await browser.close().catch(() => {});
    server.close();
}

if (failures.length > 0) {
    console.error(`\nPrerender finished with ${failures.length} failure(s):`);
    for (const failure of failures) {
        console.error(`- ${failure.route}: ${failure.message}`);
    }
    process.exit(1);
}

console.log(`\nPrerendered ${completed} routes successfully.`);
