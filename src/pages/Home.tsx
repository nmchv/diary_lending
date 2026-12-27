import { Story } from '../components/Story';
import { Button, Screenshot, Section } from '../components/ui';
import { site } from '../config';
import { categories } from '../content/features';

const story = [
  { title: 'Карточка урока', text: 'Тема, план, домашнее задание, материалы, посещаемость и оценки — в одном окне.', shot: { src: 'lesson', alt: 'Карточка урока', caption: '' } },
  { title: 'Режим урока', text: 'План и задание на экране, подсказка, кого спросить, и быстрые оценки по ходу ответа.', shot: { src: 'present', alt: 'Режим урока', caption: '' } },
  { title: 'Статистика', text: 'Средняя оценка, посещаемость и ученики, которым может понадобиться поддержка.', shot: { src: 'stats', alt: 'Статистика по классам', caption: '' } },
];

export default function Home() {
  return (
    <>
      <div className="glow relative overflow-x-clip pt-16 pb-20 md:pt-28">
        <div className="wrap relative">
          <div className="hero-copy mx-auto max-w-3xl text-center">
            <p className="eyebrow">Цифровой сервис для педагога</p>
            <h1 className="h1 h1-hero mt-6">Дневник <span className="h1-accent">учителя</span></h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted md:text-xl">
              Расписание, классы, уроки, оценки, посещаемость и планирование в одном рабочем пространстве — на компьютере и телефоне.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={site.app}>Открыть дневник</Button>
              <Button href="/features/" variant="ghost">Что он умеет</Button>
            </div>
          </div>
          <div className="hero-stage relative mx-auto mt-14 max-w-4xl pb-10" data-scroll>
            <div className="hero-desktop mx-auto w-full md:w-[90%]">
              <Screenshot eager sizes="(max-width: 900px) 90vw, 800px" shot={{ src: 'home', alt: 'Главная страница «Дневника учителя» с расписанием недели', caption: '' }} />
            </div>
            <div className="hero-phone absolute right-0 bottom-0 w-[28%] max-w-56 md:w-[19%]">
              <Screenshot eager shot={{ src: 'm-home', alt: 'Мобильная версия с расписанием на день', caption: '', mobile: true }} />
            </div>
          </div>
          <p className="mt-6 text-center text-sm text-muted">На снимках — демонстрационные данные.</p>
        </div>
      </div>

      <Section index="01" title="О проекте" lead="«Дневник учителя» собирает в одном месте то, что обычно разложено по бумажному журналу, таблицам и заметкам.">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            ['Всё об уроке — рядом', 'Тема, план, домашнее задание, материалы, посещаемость и оценки лежат в одной карточке.'],
            ['Без интернета тоже', 'После первого входа дневник открывается без сети, а изменения уходят в облако, когда связь вернётся.'],
            ['Для школы и частных занятий', 'Режим учителя и режим репетитора переключаются в шапке.'],
          ].map(([t, d], i) => (
            <article key={t} className="card p-6" data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <h3 className="text-xl font-semibold">{t}</h3><p className="mt-3 text-muted">{d}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section index="02" title="Возможности" lead="Основные разделы дневника.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ id, title, lead, icon: Icon }) => (
            <li key={id} data-reveal>
              <a className="card card-link h-full p-6" href={`/features/#${id}`}>
                <Icon size={22} className="text-accent" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{lead}</p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section index="03" title="Урок — от плана до итогов" lead="Три экрана, которые нужны каждый день.">
        <Story steps={story} />
      </Section>

      <Section index="04" title="Апробация" lead="Проект проходит проверку в реальной работе. Участники пользуются дневником, отвечают на анкеты и предлагают улучшения.">
        <div className="card cta p-8 md:p-12" data-reveal>
          <h3 className="text-2xl font-semibold md:text-3xl">Присоединяйтесь к апробации</h3>
          <p className="mt-3 max-w-xl text-muted">Если вы учитель или репетитор, попробуйте дневник и расскажите, чего в нём не хватает.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/trial/">Как участвовать</Button>
            <Button href="/feedback/" variant="ghost">Написать разработчику</Button>
          </div>
        </div>
      </Section>
    </>
  );
}
