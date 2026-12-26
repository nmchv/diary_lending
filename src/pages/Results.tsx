import { Button, PageIntro, Section } from '../components/ui';
import { results as r } from '../content/results';

export default function Results() {
  const empty = Object.values(r).every((list) => list.length === 0);
  return (
    <>
      <PageIntro eyebrow="Исследование" title="Результаты" lead="Здесь публикуются итоги апробации. Только фактические данные, по мере их получения." />
      {empty && (
        <Section title="Результатов пока нет" lead="Страница будет наполняться по ходу апробации: количественные показатели, диаграммы, ответы на анкеты, отзывы участников и выводы.">
          <Button href="/trial/">Принять участие</Button>
        </Section>
      )}
      {r.metrics.length > 0 && (
        <Section title="Показатели">
          <dl className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {r.metrics.map((m) => (
              <div key={m.label} className="card p-6"><dd className="text-4xl font-semibold text-accent">{m.value}</dd><dt className="mt-2 text-muted">{m.label}</dt></div>
            ))}
          </dl>
        </Section>
      )}
      {r.charts.length > 0 && (
        <Section title="Диаграммы">
          <div className="grid gap-5 md:grid-cols-2">
            {r.charts.map((c) => {
              const max = Math.max(...c.items.map((i) => i.value), 1);
              return (
                <figure key={c.title} className="card p-6">
                  <figcaption className="font-semibold">{c.title}</figcaption>
                  {c.items.map((i) => (
                    <div key={i.label} className="mt-4">
                      <div className="flex justify-between gap-3 text-sm"><span>{i.label}</span><span className="text-muted">{i.value} {c.unit}</span></div>
                      <div className="mt-1 h-2 rounded-full bg-raised"><div className="h-2 rounded-full bg-accent" style={{ width: `${(i.value / max) * 100}%` }} /></div>
                    </div>
                  ))}
                </figure>
              );
            })}
          </div>
        </Section>
      )}
      {r.surveys.length > 0 && (
        <Section title="Анкетирование">
          <div className="grid gap-5 md:grid-cols-3">
            {r.surveys.map((s) => <article key={s.title} className="card p-6"><h3 className="font-semibold">{s.title}</h3><p className="mt-2 text-muted">{s.summary}</p></article>)}
          </div>
        </Section>
      )}
      {r.reviews.length > 0 && (
        <Section title="Отзывы участников">
          <div className="grid gap-5 md:grid-cols-2">
            {r.reviews.map((v) => <blockquote key={v.text} className="card p-6"><p>{v.text}</p><footer className="mt-3 text-sm text-muted">{v.author}</footer></blockquote>)}
          </div>
        </Section>
      )}
      {r.conclusions.length > 0 && (
        <Section title="Выводы">
          <ul className="max-w-3xl list-disc space-y-3 pl-5">{r.conclusions.map((c) => <li key={c}>{c}</li>)}</ul>
        </Section>
      )}
    </>
  );
}
