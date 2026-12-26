import '@fontsource-variable/manrope';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import { App } from './routes';

let path = location.pathname.replace(/index\.html$/, '');
if (!path.endsWith('/')) path += '/';
const root = document.getElementById('root')!;
const app = <StrictMode><App path={path} /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

// появление блоков при прокрутке
requestAnimationFrame(() => {
  const items = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
});
// мобильное меню закрывается после выбора пункта (в том числе при переходе по якорю)
document.addEventListener('click', (e) => {
  document.querySelectorAll('header details[open]').forEach((d) => {
    if (!d.contains(e.target as Node) || (e.target as Element).closest('a')) d.removeAttribute('open');
  });
});
