import React from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
    title?: string;
    description?: string;
    keywords?: string;
    canonical?: string;
    ogImage?: string;
    schema?: object;
    noindex?: boolean;
    articleDate?: string;
    articleModified?: string;
    articleAuthor?: string;
    articleSection?: string;
}

const BASE_URL = 'https://luan-allround-service.de';

const breadcrumbLabels: Record<string, string> = {
    leistungen: 'Leistungen',
    standorte: 'Einsatzgebiete',
    projekte: 'Projekte',
    galerie: 'Galerie',
    blog: 'Ratgeber',
    'ueber-uns': 'Über uns',
    kontakt: 'Kontakt',
    impressum: 'Impressum',
    datenschutz: 'Datenschutz',
    'zaun-konfigurator': '3D-Zaunkonfigurator'
};

const SEOHead: React.FC<SEOHeadProps> = ({
    title = 'Garten- & Landschaftsbau Kuppenheim | Luan Allround Service',
    description = 'Luan Allround Service: Garten- und Landschaftsbau, Zaunbau, Pflasterarbeiten und Terrassenbau in Kuppenheim, Rastatt und Umgebung. Persönliche Beratung: 0176 47999118.',
    keywords = 'Gartenbau Kuppenheim, Garten- und Landschaftsbau Kuppenheim, Pflasterarbeiten Rastatt, Zaunbau Kuppenheim, Terrassenbau Rastatt, Doppelstabmattenzaun Rastatt, Gartenpflege Kuppenheim',
    canonical,
    ogImage = `${BASE_URL}/images/logo_resized.png`,
    schema,
    noindex = false,
    articleDate,
    articleModified,
    articleAuthor = 'Memedali Limani',
    articleSection = 'Garten- und Landschaftsbau'
}) => {
    const location = useLocation();
    const pathname = location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const withTrailingSlash = (value: string) =>
        value === BASE_URL || value === `${BASE_URL}/`
            ? `${BASE_URL}/`
            : `${value.replace(/\/+$/, '')}/`;
    const fullUrl = withTrailingSlash(canonical || `${BASE_URL}${pathname}`);

    const pathnames = pathname.split('/').filter((x) => x);
    const breadcrumbItems = [
        {
            '@type': 'ListItem',
            position: 1,
            name: 'Startseite',
            item: BASE_URL
        },
        ...pathnames.map((segment, index) => ({
            '@type': 'ListItem',
            position: index + 2,
            name: breadcrumbLabels[segment] || segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
            item: `${BASE_URL}/${pathnames.slice(0, index + 1).join('/')}/`
        }))
    ];

    return (
        <Helmet>
            <html lang="de" />
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />

            <link rel="canonical" href={fullUrl} />
            <link rel="alternate" hrefLang="de-DE" href={fullUrl} />
            <link rel="alternate" hrefLang="de" href={fullUrl} />
            <link rel="alternate" hrefLang="x-default" href={fullUrl} />

            <meta
                name="robots"
                content={
                    noindex
                        ? 'noindex, nofollow'
                        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
                }
            />
            <meta
                name="googlebot"
                content={
                    noindex
                        ? 'noindex, nofollow'
                        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1'
                }
            />

            {/* Open Graph */}
            <meta property="og:type" content={articleDate ? 'article' : 'website'} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:image" content={ogImage} />
            <meta property="og:locale" content="de_DE" />
            <meta property="og:site_name" content="Luan Allround Service" />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:alt" content="Luan Allround Service – Garten- und Landschaftsbau in Kuppenheim" />

            {articleDate && <meta property="article:published_time" content={articleDate} />}
            {articleDate && <meta property="article:author" content={articleAuthor} />}
            {articleDate && <meta property="article:section" content={articleSection} />}
            {articleModified && <meta property="article:modified_time" content={articleModified} />}

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={ogImage} />

            {/* Geo tags */}
            <meta name="geo.region" content="DE-BW" />
            <meta name="geo.placename" content="Kuppenheim, Baden-Württemberg" />
            <meta name="geo.position" content="48.8265;8.2535" />
            <meta name="ICBM" content="48.8265, 8.2535" />

            {schema && (
                <script type="application/ld+json" data-schema="page">
                    {JSON.stringify(schema)}
                </script>
            )}

            <script type="application/ld+json" data-schema="breadcrumb">
                {JSON.stringify({
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: breadcrumbItems
                })}
            </script>
        </Helmet>
    );
};

export default SEOHead;
