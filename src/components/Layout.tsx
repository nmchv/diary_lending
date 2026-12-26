import { BookMarked, Menu, Moon, Sun } from 'lucide-react';
import type { ReactNode } from 'react';
import { contacts, site } from '../config';

export const nav = [
  { href: '/features/', label: 'Возможности' },
  { href: '/download/', label: 'Скачать' },
  { href: '/trial/', label: 'Апробация' },
  { href: '/results/', label: 'Результаты' },
  { href: '/feedback/', label: 'Обратная связь' },
];

function Links({ path }: { path: string }) {
  return nav.map((n) => (
    <a key={n.href} href={n.href} className="nav-link" aria-current={n.href === path ? 'page' : undefined}>{n.label}</a>
  ));
}

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">К содержанию</a>
      <header className="header">
        <div className="wrap flex h-15 items-center justify-between gap-4">
          <a href="/" className="flex min-h-11 items-center gap-3 text-[0.95rem] font-semibold">
            <BookMarked size={22} className="text-accent" aria-hidden="true" />{site.name}
          </a>
          <div className="flex items-center gap-3">
            <nav className="hidden gap-7 lg:flex" aria-label="Основная навигация"><Links path={path} /></nav>
            <a href={site.app} target="_blank" rel="noopener noreferrer" className="btn btn-small hidden sm:inline-flex">Открыть дневник</a>
            <button type="button" className="icon-btn" data-theme-toggle aria-label="Сменить тему" title="Сменить тему">
              <Moon size={18} className="only-dark" aria-hidden="true" /><Sun size={18} className="only-light" aria-hidden="true" />
            </button>
            <details className="relative lg:hidden">
              <summary className="icon-btn" aria-label="Меню"><Menu size={18} aria-hidden="true" /></summary>
              <nav className="menu" aria-label="Мобильная навигация">
                <Links path={path} />
                <a href={site.app} target="_blank" rel="noopener noreferrer" className="nav-link">Открыть дневник</a>
              </nav>
            </details>
          </div>
        </div>
      </header>
      <main id="main" className="min-h-[65vh]">{children}</main>
      <footer className="border-t border-line py-10 text-sm text-muted">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <p>© 2026 {contacts.developer} · экосистема <a className="link" href={site.main}>nmchv</a></p>
          <nav className="flex flex-wrap gap-x-6" aria-label="Навигация в подвале">
            <a href="/" className="nav-link">Главная</a><Links path={path} />
          </nav>
        </div>
      </footer>
    </>
  );
}
