// Готовый HTML для каждой страницы: быстрая первая отрисовка, SEO и работающие прямые ссылки на GitHub Pages.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pages, render, siteUrl } from '../dist-ssr/entry-server.js';

// Для быстрой первой отрисовки стили и скрипт темы встраиваются прямо в HTML,
// а основные шрифты подгружаются заранее.
const fonts = readdirSync('dist/assets')
  .filter((f) => /^manrope-(cyrillic|latin)-wght.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
  .join('');
const template = readFileSync('dist/index.html', 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/, (_, file) => `${fonts}<style>${readFileSync(`dist/${file}`, 'utf8')}</style>`)
  .replace('<script src="/theme.js"></script>', () => `<script>${readFileSync('dist/theme.js', 'utf8')}</script>`);
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const html = (path, head) => template.replace('<!--head-->', () => head).replace('<!--app-->', () => render(path));

for (const { path, title, description, keywords } of pages) {
  const url = siteUrl + path;
  const head = [
    `<title>${attr(title)}</title>`,
    `<meta name="description" content="${attr(description)}" />`,
    `<meta name="keywords" content="${attr(keywords)}" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:locale" content="ru_RU" />',
    `<meta property="og:title" content="${attr(title)}" />`,
    `<meta property="og:description" content="${attr(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}/og.jpg" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ].join('\n    ');
  mkdirSync(`dist${path}`, { recursive: true });
  writeFileSync(`dist${path}index.html`, html(path, head));
}
writeFileSync('dist/404.html', html('/404/', '<title>Страница не найдена — Дневник учителя</title>\n    <meta name="robots" content="noindex" />'));
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`prerendered ${pages.length} pages + 404`);
