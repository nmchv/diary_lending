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

// движение, привязанное к прокрутке: --p от 0 (блок внизу экрана) до 1 (поднялся к верху)
const scenes = document.querySelectorAll<HTMLElement>('[data-scroll]');
const copy = document.querySelector<HTMLElement>('.hero-copy');
let frame = 0;
const update = () => {
  frame = 0;
  copy?.style.setProperty('--hero', Math.min(1, scrollY / 600).toFixed(3));
  for (const el of scenes) {
    // offsetTop не зависит от transform самой сцены
    let top = -scrollY;
    for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
    const start = Math.min(innerHeight * 0.75, top + scrollY);
    const p = Math.min(1, Math.max(0, (start - top) / (start - innerHeight * 0.1 || 1)));
    el.style.setProperty('--p', p.toFixed(3));
  }
};
const schedule = () => { frame ||= requestAnimationFrame(update); };
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule, { passive: true });
update();
