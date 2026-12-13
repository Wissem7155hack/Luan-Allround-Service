import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

/**
 * Drop-in replacement for react-router-dom Link.
 *
 * The canonical URL of every page ends with a trailing slash
 * (for example /leistungen/), and GitHub Pages serves those pages
 * directly at the slash URL. Links without the slash would be sent
 * to a 301 redirector instead of the canonical page, which wastes
 * crawl budget and hides the referring page from Google.
 *
 * This wrapper normalises internal string paths to the trailing-slash
 * form. External URLs, file paths (with an extension), hashes and
 * query-only targets are passed through unchanged.
 */
export function normalizeInternalPath(to: unknown): unknown {
    if (typeof to !== 'string') return to;
    if (!to.startsWith('/') || to.startsWith('//')) return to;
    if (to === '/') return to;

    const hashIndex = to.indexOf('#');
    const queryIndex = to.indexOf('?');
    let cut = to.length;
    if (hashIndex >= 0) cut = Math.min(cut, hashIndex);
    if (queryIndex >= 0) cut = Math.min(cut, queryIndex);

    const path = to.slice(0, cut);
    const suffix = to.slice(cut);
    if (!path || path.endsWith('/')) return to;

    const lastSegment = path.split('/').pop() || '';
    if (lastSegment.includes('.')) return to;

    return path + '/' + suffix;
}

const SmartLink = React.forwardRef(({ to, ...props }: any, ref: any) =>
    React.createElement(RouterLink, { to: normalizeInternalPath(to), ref, ...props })
);

export { SmartLink as Link };
export default SmartLink;
