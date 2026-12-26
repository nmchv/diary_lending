import { Bug, Lightbulb, MessageSquare, type LucideIcon } from 'lucide-react';
import { Button, PageIntro, Section } from '../components/ui';
import { contacts, site } from '../config';

const cards: [LucideIcon, string, string, string][] = [
  [Bug, 'Сообщить об ошибке', 'Опишите, что вы делали, что ожидали и что произошло. Укажите устройство и браузер. Не присылайте данные учеников.', 'Сообщить'],
  [Lightbulb, 'Предложить улучшение', 'Чего не хватает в работе? Какой шаг занимает слишком много времени?', 'Предложить'],
  [MessageSquare, 'Форма обратной связи', 'Любые вопросы и отзывы о дневнике.', 'Открыть форму'],
];

export default function Feedback() {
  return (
    <>
      <PageIntro eyebrow="Связь с разработчиком" title="Обратная связь" lead="Дневник развивается по отзывам тех, кто им пользуется." />
      <Section title="Напишите нам">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map(([Icon, title, text, action]) => (
            <article key={title} className="card flex flex-col p-6" data-reveal>
              <Icon className="text-accent" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 mb-6 text-muted">{text}</p>
              {contacts.feedbackForm && <div className="mt-auto"><Button href={contacts.feedbackForm} variant="ghost">{action}</Button></div>}
            </article>
          ))}
        </div>
      </Section>
      <Section title="Контакты" lead={`Разработчик — ${contacts.developer}.`}>
        <ul className="max-w-2xl border-t border-line">
          {[
            ['Telegram', contacts.telegramName, contacts.telegram],
            ['GitHub', '@nmchv', contacts.github],
            ['Сайт', 'nmchv.ru', site.main],
          ].filter(([, , href]) => href).map(([label, value, href]) => (
            <li key={label} className="border-b border-line">
              <a href={href} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between gap-4 py-4 transition-colors hover:text-accent">
                <span className="text-muted">{label}</span><span>{value}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
