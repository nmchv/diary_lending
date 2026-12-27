import { versions } from '../content/versions';
import { Check } from 'lucide-react';
import { Gallery } from '../components/Gallery';
import { Button, PageIntro, Section } from '../components/ui';
import { site } from '../config';
import { categories } from '../content/features';

export default function Features() {
  return (
    <>
      <PageIntro eyebrow={`Версия ${versions[0].v}`} title="Возможности" lead="Что умеет дневник и как это пригодится в работе. Все снимки сделаны в самом приложении на демонстрационных данных.">
        <nav className="mt-10 flex flex-wrap gap-2" aria-label="Категории">
          {categories.map((c) => <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>)}
        </nav>
      </PageIntro>
      {categories.map((c, i) => (
        <section key={c.id} id={c.id} className="border-t border-line py-14 md:py-20">
          <div className="wrap feature">
            <div className="feature-head" data-reveal>
              <span className="mb-3 block text-sm tracking-[0.14em] text-accent tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="text-3xl font-semibold tracking-tight">{c.title}</h2>
              <p className="mt-3 text-muted">{c.lead}</p>
            </div>
            <div className="feature-media" data-reveal="zoom"><Gallery shots={c.shots} label={c.title} /></div>
            <div className="feature-text" data-reveal>
              <ul className="space-y-2.5 text-[0.95rem]">
                {c.points.map((p) => (
                  <li key={p} className="flex gap-3"><Check size={17} className="mt-1 shrink-0 text-accent" aria-hidden="true" />{p}</li>
                ))}
              </ul>
              <p className="mt-6 border-l-2 border-accent pl-4 text-sm text-muted"><b className="text-text">Пример.</b> {c.example}</p>
              {c.id === 'data' && (
                <p className="mt-4 border-l-2 border-line pl-4 text-sm text-muted">
                  <b className="text-text">Где хранятся данные.</b> Записи лежат в браузере на вашем устройстве и копируются в облако (Supabase) под вашим аккаунтом. Другие пользователи их не видят, но администратор сервиса может просматривать и выгружать данные аккаунтов.
                </p>
              )}
            </div>
          </div>
        </section>
      ))}
      <Section title="Попробуйте сами">
        <Button href={site.app}>Открыть дневник</Button>
      </Section>
    </>
  );
}
