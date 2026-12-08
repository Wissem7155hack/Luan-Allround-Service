/**
 * Single source of truth for every indexable route.
 * Used by the prerender, sitemap and verification scripts.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const SITE_URL = 'https://luan-allround-service.de';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const read = (relative) => fs.readFileSync(path.join(root, relative), 'utf8');

const collectSlugs = (relative) => {
    const source = read(relative);
    const slugs = [...source.matchAll(/slug:\s*'([^']+)'/g)].map((match) => match[1]);
    if (slugs.length === 0) {
        throw new Error(`No slugs found in ${relative}`);
    }
    return [...new Set(slugs)];
};

export const serviceSlugs = collectSlugs('data/services.ts');
export const citySlugs = collectSlugs('data/locations.ts');
export const blogSlugs = collectSlugs('data/blogPosts.ts');

const staticRoutes = [
    { route: '/', priority: '1.0', changefreq: 'weekly' },
    { route: '/leistungen', priority: '0.9', changefreq: 'monthly' },
    { route: '/standorte', priority: '0.9', changefreq: 'monthly' },
    { route: '/projekte', priority: '0.8', changefreq: 'monthly' },
    { route: '/galerie', priority: '0.8', changefreq: 'monthly' },
    { route: '/blog', priority: '0.8', changefreq: 'weekly' },
    { route: '/ueber-uns', priority: '0.7', changefreq: 'yearly' },
    { route: '/kontakt', priority: '0.9', changefreq: 'yearly' },
    { route: '/zaun-konfigurator', priority: '0.8', changefreq: 'monthly' },
    { route: '/impressum', priority: '0.2', changefreq: 'yearly' },
    { route: '/datenschutz', priority: '0.2', changefreq: 'yearly' }
];

const locationRoutes = citySlugs.map((slug) => ({
    route: `/standorte/${slug}`,
    priority: slug === 'kuppenheim' || slug === 'rastatt' ? '0.9' : '0.8',
    changefreq: 'monthly'
}));

const blogRoutes = blogSlugs.map((slug) => ({
    route: `/blog/${slug}`,
    priority: '0.7',
    changefreq: 'monthly'
}));

const serviceRoutes = serviceSlugs.flatMap((service) =>
    citySlugs.map((city) => ({
        route: `/${service}-${city}`,
        priority: city === 'kuppenheim' || city === 'rastatt' ? '0.8' : '0.7',
        changefreq: 'monthly'
    }))
);

export const routeEntries = [
    ...staticRoutes,
    ...locationRoutes,
    ...blogRoutes,
    ...serviceRoutes
];

export const allRoutes = routeEntries.map((entry) => entry.route);

export const urlForRoute = (route) =>
    route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.replace(/\/+$/, '')}/`;
