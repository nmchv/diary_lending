import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync, statSync } from 'node:fs';
import { pages, render, siteUrl } from '../dist-ssr/entry-server.js';

const fonts = readdirSync('dist/assets')
  .filter((f) => /^manrope-(cyrillic|latin)-wght.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('');
const template = readFileSync('dist/index.html', 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, file) => `${fonts}<style>${readFileSync(`dist/${file}`, 'utf8')}</style>`)
  .replace('<script src="/theme.js"></script>', () => `<script>${readFileSync('dist/theme.js', 'utf8')}</script>`);
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const lastmod = new Date().toISOString().slice(0, 10);

const jsonLd = (path) => {
  const base = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: 'Дневник учителя',
        url: siteUrl + '/',
        inLanguage: 'ru',
        description: 'Цифровой дневник для учителя и репетитора: расписание, классы, уроки, оценки, посещаемость, планирование и статистика.',
      },
      {
        '@type': 'Organization',
        name: 'nmchv',
        url: 'https://nmchv.ru',
      },
      {
        '@type': 'SoftwareApplication',
        name: 'Дневник учителя',
        applicationCategory: 'EducationApplication',
        operatingSystem: 'Web, Windows, Android',
        url: siteUrl + '/',
        author: { '@type': 'Organization', name: 'nmchv', url: 'https://nmchv.ru' },
        description: 'Цифровой инструмент для организации работы школьных учителей, преподавателей и репетиторов.',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'RUB' },
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(base)}</script>`;
};

const html = (path, head) => template.replace('<!--head-->', () => head).replace('<!--app-->', () => render(path));

for (const { path, title, description, keywords } of pages) {
  const url = siteUrl + path;
  const head = [
    `<title>${attr(title)}</title>`,
    `<meta name="description" content="${attr(description)}" />`,
    `<meta name="keywords" content="${attr(keywords)}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="ru_RU" />',
    `<meta property="og:title" content="${attr(title)}" />`,
    `<meta property="og:description" content="${attr(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og.jpg" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${attr(title)}" />`,
    `<meta name="twitter:description" content="${attr(description)}" />`,
    `<meta name="twitter:image" content="${siteUrl}/og.jpg" />`,
    path === '/' ? jsonLd(path) : '',
  ].join('\n    ');
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, html(path, head));
}
writeFileSync('dist/404.html', html('/404/', '<title>Страница не найдена — Дневник учителя</title>\n    <meta name="robots" content="noindex, follow" />'));
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${siteUrl}${p.path}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`);
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${pages.length} pages + 404`);
