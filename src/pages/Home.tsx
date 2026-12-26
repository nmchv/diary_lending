import { Button, Screenshot, Section } from '../components/ui';
import { site } from '../config';
import { categories } from '../content/features';

export default function Home() {
  return (
    <>
      <div className="glow relative overflow-hidden pt-16 pb-20 md:pt-24">
        <div className="wrap relative">
          <div className="max-w-3xl">
            <p className="eyebrow">Цифровой сервис для педагога</p>
            <h1 className="h1 mt-6">Дневник<span className="block font-medium text-muted">учителя</span></h1>
            <p className="mt-6 max-w-2xl text-lg text-muted md:text-xl">
              Расписание, классы, уроки, оценки, посещаемость и планирование в одном рабочем пространстве — на компьютере и телефоне.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.app}>Открыть дневник</Button>
              <Button href="/features/" variant="ghost">Что он умеет</Button>
            </div>
          </div>
          <div className="relative mt-14 pb-10">
            <div className="w-full md:w-[88%]">
              <Screenshot eager sizes="(max-width: 1200px) 90vw, 1050px" shot={{ src: 'home', alt: 'Главная страница «Дневника учителя» с расписанием недели', caption: '' }} />
            </div>
            <div className="absolute right-0 bottom-0 w-[30%] max-w-60 md:w-[20%]">
              <Screenshot eager shot={{ src: 'm-home', alt: 'Мобильная версия с расписанием на день', caption: '', mobile: true }} />
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">На снимках — демонстрационные данные.</p>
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
        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]" data-reveal>
          <Screenshot shot={{ src: 'present', alt: 'Режим урока', caption: '' }} sizes="(max-width: 1024px) 100vw, 680px" />
          <div>
            <h3 className="text-2xl font-semibold">Режим урока</h3>
            <p className="mt-3 text-muted">План и домашнее задание на экране, подсказка, кого спросить, оценки, баллы и отметки о посещаемости — не открывая карточки по одной.</p>
          </div>
        </div>
      </Section>

      <Section index="03" title="Апробация" lead="Проект проходит проверку в реальной работе. Участники пользуются дневником, отвечают на анкеты и предлагают улучшения.">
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
