import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const siteUrl = 'https://www.diary.nmchv.ru';
const pages = ['/', '/features/', '/download/', '/trial/', '/results/', '/feedback/'];

let errors = [];
function fail(msg) { errors.push(msg); }

// robots.txt
const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap: ' + siteUrl + '/sitemap.xml')) fail('robots.txt missing sitemap');

// sitemap
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const unique = new Set(locs);
if (locs.length !== unique.size) fail('sitemap has duplicates');
for (const p of pages) {
  if (!locs.includes(siteUrl + p)) fail('sitemap missing ' + p);
}
// no 404
if (locs.some(l => l.includes('/404'))) fail('sitemap contains 404');

// pages
const titles = new Set();
for (const p of pages) {
  const html = readFileSync(join(dist, p, 'index.html'), 'utf8');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  if (!title) fail(p + ' missing title');
  if (titles.has(title)) fail('duplicate title: ' + title);
  titles.add(title);
  if (!html.includes('<meta name="description"')) fail(p + ' missing description');
  if (!html.includes('rel="canonical" href="' + siteUrl + p + '"')) fail(p + ' bad canonical');
  if (!html.includes('lang="ru"')) fail(p + ' missing lang');
  const h1Count = (html.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) fail(p + ' h1 count ' + h1Count);
  if (html.includes('noindex')) fail(p + ' has noindex');
  const ldMatch = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  if (p === '/' ) {
    if (!ldMatch) fail('home missing json-ld');
    else { try { JSON.parse(ldMatch[1]); } catch(e){ fail('invalid json-ld: '+e.message); } }
  }
}
// 404 page
const notfound = readFileSync(join(dist, '404.html'), 'utf8');
if (!notfound.includes('noindex')) fail('404 missing noindex');

// json-ld home
const home = readFileSync(join(dist, 'index.html'), 'utf8');
if (!home.includes('application/ld+json')) fail('home missing json-ld');

if (errors.length) {
  console.error('SEO CHECK FAILED:');
  errors.forEach(e => console.error(' - ' + e));
  process.exit(1);
}
console.log('SEO check passed');
