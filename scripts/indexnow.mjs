/**
 * Submits every indexable URL to IndexNow (Bing, Yandex, Seznam and partners).
 * Run after a successful deploy: node scripts/indexnow.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL, allRoutes, root, urlForRoute } from './routes.mjs';

const keyFile = path.join(root, 'scripts', 'indexnow-key.txt');
if (!fs.existsSync(keyFile)) {
    console.error('IndexNow key missing. Run npm run seo first.');
    process.exit(1);
}

const key = fs.readFileSync(keyFile, 'utf8').trim();
const host = new URL(SITE_URL).hostname;
const keyLocation = `${SITE_URL}/${key}.txt`;
const urlList = [...new Set(allRoutes.map((route) => urlForRoute(route)))];

const keyResponse = await fetch(keyLocation);
const keyBody = keyResponse.ok ? (await keyResponse.text()).trim() : '';
if (keyBody !== key) {
    console.error(`IndexNow key file is not reachable or does not match: ${keyLocation} (${keyResponse.status})`);
    process.exit(1);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList })
});

console.log(`IndexNow: submitted ${urlList.length} URLs, status ${response.status}.`);
if (!response.ok) {
    console.error(await response.text());
    process.exit(1);
}
