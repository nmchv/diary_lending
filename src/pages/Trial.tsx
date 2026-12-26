import { Button, PageIntro, Section } from '../components/ui';
import { contacts } from '../config';
import { trial } from '../content/trial';

export default function Trial() {
  return (
    <>
      <PageIntro eyebrow="Для участников" title="Апробация" lead={trial.goal} />
      {trial.research.length > 0 && (
        <Section title="Об исследовании">
          <div className="max-w-3xl space-y-4 text-muted">{trial.research.map((p) => <p key={p}>{p}</p>)}</div>
        </Section>
      )}
      <Section title="Задачи и порядок участия">
        <div className="grid gap-5 md:grid-cols-2">
          {([['Задачи', trial.tasks], ['Как участвовать', trial.participation]] as const).map(([title, items]) => (
            <div key={title} className="card p-6" data-reveal>
              <h3 className="text-lg font-semibold">{title}</h3>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted">{items.map((t) => <li key={t}>{t}</li>)}</ol>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Этапы и анкеты">
        <ol className="max-w-3xl border-t border-line">
          {trial.stages.map((s, i) => (
            <li key={s.title} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[48px_1fr_auto] sm:items-center" data-reveal>
              <span className="text-sm text-accent tabular-nums">0{i + 1}</span>
              <div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
                {s.dates && <p className="mt-1 text-sm text-accent">{s.dates}</p>}
              </div>
              {s.survey === null ? null : s.survey
                ? <Button href={s.survey} variant="ghost">Пройти</Button>
                : <span className="status">Анкета появится позже</span>}
            </li>
          ))}
        </ol>
      </Section>
      <Section title="Инструкция для участника">
        <ul className="max-w-3xl list-disc space-y-3 pl-5 text-muted">{trial.instructions.map((t) => <li key={t}>{t}</li>)}</ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={contacts.telegram}>Записаться в Telegram</Button>
          <Button href="/download/" variant="ghost">Где открыть дневник</Button>
        </div>
      </Section>
    </>
  );
}
