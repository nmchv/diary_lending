import { Check } from 'lucide-react';
import { Gallery } from '../components/Gallery';
import { Button, PageIntro, Section } from '../components/ui';
import { site } from '../config';
import { categories } from '../content/features';

export default function Features() {
  return (
    <>
      <PageIntro eyebrow="Версия 6.1" title="Возможности" lead="Что умеет дневник и как это пригодится в работе. Все снимки сделаны в самом приложении на демонстрационных данных.">
        <nav className="mt-10 flex flex-wrap gap-2" aria-label="Категории">
          {categories.map((c) => <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>)}
        </nav>
      </PageIntro>
      {categories.map((c, i) => (
        <Section key={c.id} id={c.id} index={String(i + 1).padStart(2, '0')} title={c.title} lead={c.lead}>
          <div data-reveal="zoom"><Gallery shots={c.shots} label={c.title} /></div>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-[1.4fr_1fr]">
            <ul className="space-y-3">
              {c.points.map((p, n) => (
                <li key={p} className="flex gap-3" data-reveal style={{ transitionDelay: `${n * 60}ms` }}>
                  <Check size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />{p}
                </li>
              ))}
            </ul>
            <aside className="card self-start p-6" data-reveal>
              <p className="text-sm tracking-wider text-accent uppercase">Пример</p>
              <p className="mt-3 text-muted">{c.example}</p>
            </aside>
          </div>
          {c.id === 'data' && (
            <div className="card mt-8 p-6 text-muted" data-reveal>
              <h3 className="text-lg font-semibold text-text">Где хранятся данные</h3>
              <p className="mt-2">Записи лежат в браузере на вашем устройстве и копируются в облако (Supabase) под вашим аккаунтом. Другие пользователи их не видят, но администратор сервиса может просматривать и выгружать данные аккаунтов.</p>
            </div>
          )}
        </Section>
      ))}
      <Section title="Попробуйте сами">
        <Button href={site.app}>Открыть дневник</Button>
      </Section>
    </>
  );
}
