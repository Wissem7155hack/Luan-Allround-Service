/**
 * Generates the crawl and discovery files from the shared route manifest:
 *   - sitemap.xml
 *   - sitemap-images.xml
 *   - robots.txt
 *   - llms.txt (GEO)
 *   - IndexNow key file
 *
 * Writes to both public/ (for dev and the next build) and dist/ (for deploy).
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { SITE_URL, root, routeEntries, urlForRoute } from './routes.mjs';

const publicDir = path.join(root, 'public');
const distDir = path.join(root, 'dist');
const today = new Date().toISOString().slice(0, 10);

// Use the date of the last committed change instead of the build time, so
// <lastmod> only moves when the site actually changed. A lastmod that resets on
// every deploy is ignored by search engines.
let contentDate = today;
try {
    const fromGit = execSync('git log -1 --format=%cs HEAD', { cwd: root, encoding: 'utf8' }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(fromGit)) contentDate = fromGit;
} catch {
    contentDate = today;
}

const escapeXml = (value) =>
    value
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&apos;');

// ---------------------------------------------------------------------------
// sitemap.xml
// ---------------------------------------------------------------------------
const sitemapEntries = routeEntries
    .map((entry) => {
        const loc = urlForRoute(entry.route);
        return [
            '  <url>',
            `    <loc>${escapeXml(loc)}</loc>`,
            `    <lastmod>${contentDate}</lastmod>`,
            `    <changefreq>${entry.changefreq}</changefreq>`,
            `    <priority>${entry.priority}</priority>`,
            '  </url>'
        ].join('\n');
    })
    .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries}
</urlset>
`;

// ---------------------------------------------------------------------------
// sitemap-images.xml
// ---------------------------------------------------------------------------
const imagesDir = path.join(publicDir, 'images');
const imageFiles = fs.existsSync(imagesDir)
    ? fs.readdirSync(imagesDir).filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
    : [];

const galleryImages = imageFiles.filter((file) => /^\d+\.(jpe?g|png|webp)$/i.test(file));
const beforeAfter = imageFiles.filter((file) => /^(before|after)\./i.test(file));
const generalImages = imageFiles.filter((file) =>
    /^(logo|logo_resized|grass|house|SERVICES|turf|pruining)\./i.test(file)
);

const imageGroups = [
    { page: '/', files: generalImages },
    { page: '/projekte', files: beforeAfter },
    { page: '/galerie', files: galleryImages }
].filter((group) => group.files.length > 0);

const imageSitemapEntries = imageGroups
    .map((group) => {
        const loc = urlForRoute(group.page);
        const images = group.files
            .map((file) => {
                const imageUrl = `${SITE_URL}/images/${encodeURIComponent(file)}`;
                const title = file
                    .replace(/\.[^.]+$/, '')
                    .replaceAll('-', ' ')
                    .replaceAll('_', ' ');
                return [
                    '    <image:image>',
                    `      <image:loc>${escapeXml(imageUrl)}</image:loc>`,
                    `      <image:title>${escapeXml(`Luan Allround Service – ${title}`)}</image:title>`,
                    '    </image:image>'
                ].join('\n');
            })
            .join('\n');
        return [
            '  <url>',
            `    <loc>${escapeXml(loc)}</loc>`,
            images,
            '  </url>'
        ].join('\n');
    })
    .join('\n');

const imageSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${imageSitemapEntries}
</urlset>
`;

// ---------------------------------------------------------------------------
// robots.txt
// ---------------------------------------------------------------------------
const robots = `# Luan Allround Service
User-agent: *
Allow: /
Disallow: /404.html

# Search engines
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

# Generative engine crawlers (GEO)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
Sitemap: ${SITE_URL}/sitemap-images.xml
`;

// ---------------------------------------------------------------------------
// llms.txt (GEO summary for AI assistants)
// ---------------------------------------------------------------------------
const serviceLines = routeEntries
    .filter((entry) => /^\/[a-z]+-kuppenheim$/.test(entry.route))
    .map((entry) => {
        const name = entry.route.replace('/', '').replace('-kuppenheim', '');
        return `- [${name}](${urlForRoute(entry.route)})`;
    });

const locationLines = routeEntries
    .filter((entry) => entry.route.startsWith('/standorte/'))
    .map((entry) => `- [${entry.route.split('/').pop()}](${urlForRoute(entry.route)})`);

const blogSource = fs.readFileSync(path.join(root, 'data', 'blogPosts.ts'), 'utf8');
const blogLines = [...blogSource.matchAll(/slug: '([^']+)',\s*\n\s*title: '([^']+)'/g)]
    .map((match) => `- [${match[2]}](${SITE_URL}/blog/${match[1]}/)`);

const llms = `# Luan Allround Service

> Garten- und Landschaftsbau in Kuppenheim, Baden-Württemberg. Zaunbau,
> Doppelstabmattenzäune, Sichtschutz, Gabionen, Pflasterarbeiten, Terrassenbau,
> Gartenpflege, Rasenpflege, Heckenschnitt, Rollrasen und Baumpflege.

## Unternehmen

- Name: Luan Allround Service
- Inhaber: Memedali Limani
- Adresse: Friedrichstraße 100, 76456 Kuppenheim, Deutschland
- Telefon: +49 176 47999118
- E-Mail: luanallroundservice@gmail.com
- Website: ${SITE_URL}/
- Öffnungszeiten: Mo–Do 07:30–18:00, Fr 07:30–13:00, Sa 08:00–12:00
- Einsatzgebiet: Kuppenheim, Rastatt, Baden-Baden, Karlsruhe, Gaggenau,
  Bischweier, Waldbronn und Landau in der Pfalz; Anfahrt im Umkreis von
  bis zu ca. 150 km um Kuppenheim nach Absprache

## Leistungen

${serviceLines.join('\n')}

## Einsatzgebiete

${locationLines.join('\n')}

## Ratgeber

${blogLines.join('\n')}

## Weitere Seiten

- [Leistungen](${SITE_URL}/leistungen/)
- [Projekte](${SITE_URL}/projekte/)
- [Galerie](${SITE_URL}/galerie/)
- [Ratgeber](${SITE_URL}/blog/)
- [Über uns](${SITE_URL}/ueber-uns/)
- [Kontakt](${SITE_URL}/kontakt/)
- [3D-Zaunkonfigurator](${SITE_URL}/zaun-konfigurator/)

## Hinweise

Auf der Website werden keine Preise genannt. Angaben zu Leistungen und
Einsatzgebieten sind sachlich beschrieben. Verbindliche Angebote entstehen
erst nach einer Vor-Ort-Besichtigung und individueller Abstimmung.
`;

// ---------------------------------------------------------------------------
// IndexNow key
// ---------------------------------------------------------------------------
const keyFile = path.join(root, 'scripts', 'indexnow-key.txt');
let indexNowKey;
if (fs.existsSync(keyFile)) {
    indexNowKey = fs.readFileSync(keyFile, 'utf8').trim();
} else {
    indexNowKey = crypto.randomBytes(16).toString('hex');
    fs.writeFileSync(keyFile, `${indexNowKey}\n`, 'utf8');
}

const outputs = [
    ['sitemap.xml', sitemap],
    ['sitemap-images.xml', imageSitemap],
    ['robots.txt', robots],
    ['llms.txt', llms],
    [`${indexNowKey}.txt`, `${indexNowKey}\n`]
];

for (const directory of [publicDir, distDir]) {
    if (!fs.existsSync(directory)) continue;
    for (const [file, content] of outputs) {
        fs.writeFileSync(path.join(directory, file), content, 'utf8');
    }
}

// Add noindex to the GitHub Pages fallback 404 so it can never be indexed.
for (const notFoundPath of [path.join(publicDir, '404.html'), path.join(distDir, '404.html')]) {
    if (!fs.existsSync(notFoundPath)) continue;
    const html = fs.readFileSync(notFoundPath, 'utf8');
    if (!html.includes('name="robots"')) {
        fs.writeFileSync(
            notFoundPath,
            html.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n    <meta name="robots" content="noindex">'),
            'utf8'
        );
    }
}

console.log(`Generated sitemap.xml with ${routeEntries.length} routes.`);
console.log(`Generated sitemap-images.xml with ${imageGroups.reduce((total, group) => total + group.files.length, 0)} images.`);
console.log('Generated robots.txt, llms.txt and IndexNow key file.');
console.log(`IndexNow key: ${indexNowKey}`);
