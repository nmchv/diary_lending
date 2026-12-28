import { Apple, Download as DownloadIcon, Globe, Monitor, Smartphone, ArrowDown, BookMarked, type LucideIcon } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Button, PageIntro, Screenshot, Section } from '../components/ui';
import { downloads, site } from '../config';
import type { Shot } from '../content/features';
import { versions } from '../content/versions';

const { windows: win, android } = downloads;

type Platform = {
  id: string; icon: LucideIcon; kind: string; title: string; short: string; lead: string;
  requirements: [string, string][]; action: ReactNode; steps: { title: string; items: string[] }[]; shots: Shot[]; note: string;
};

const desktop = (src: string, caption: string): Shot => ({ src, caption, alt: caption });
const phone = (src: string, caption: string): Shot => ({ src, caption, alt: caption, mobile: true });
const phoneShots = [phone('m-home', 'Расписание на день'), phone('m-lesson', 'Карточка урока')];

/** Порядок здесь — это порядок и на схеме, и на странице. */
const allPlatforms: Platform[] = [
  {
    id: 'online', icon: Globe, kind: 'В браузере', title: 'Онлайн-версия', short: 'Открывается сразу, без установки',
    lead: 'Дневник работает прямо на сайте: войдите в аккаунт с любого компьютера. Здесь всегда самая новая версия. Подходит и для macOS и Linux.',
    requirements: [
      ['Браузер', 'Актуальный Chrome, Edge, Firefox, Яндекс Браузер или Safari с включённым JavaScript.'],
      ['Интернет', 'Нужен для регистрации, первого входа, синхронизации и погоды.'],
    ],
    action: <>
      <Button href={site.app}>Открыть дневник</Button>
      <p className="text-sm text-muted">Адрес сайта: <a className="link" href={site.app} target="_blank" rel="noopener noreferrer">{site.app.replace('https://', '')}</a></p>
    </>,
    steps: [],
    shots: [desktop('home', 'Главная и расписание'), desktop('stats', 'Статистика по классам')],
    note: 'Снимки веб-версии.',
  },
  {
    id: 'windows', icon: Monitor, kind: 'Программа', title: 'Windows', short: 'Отдельное приложение для компьютера',
    lead: `Отдельная программа для компьютера, установщик ${win.size}. Это прежняя сборка: дневник ${win.version} от ${win.built}, сама не обновляется. Новая W1.0 в загрузки ещё не выложена, свежий дневник открывается в браузере.`,
    requirements: [
      ['Система', 'Windows 10 или 11, 64-разрядная.'],
      ['Интернет', 'Нужен для регистрации, первого входа, синхронизации и погоды.'],
    ],
    action: <a className="btn" href={win.url} download="Setup.1.0.0.exe">Скачать для Windows (.exe)<DownloadIcon size={16} aria-hidden="true" /></a>,
    steps: [{ title: 'Как установить', items: [
      'Скачайте установщик и запустите его.',
      'Файл не имеет цифровой подписи, поэтому Windows может показать предупреждение SmartScreen. Если скачали файл по ссылке с этой страницы, нажмите «Подробнее» → «Выполнить в любом случае».',
      'Войдите в аккаунт или зарегистрируйтесь.',
    ] }],
    shots: [desktop('planning', 'Планирование по программе'), desktop('students', 'Список учеников')],
    note: 'Снимки интерфейса дневника из веб-версии; в прежней сборке для Windows он может отличаться.',
  },
  {
    id: 'android', icon: Smartphone, kind: 'Приложение', title: 'Android', short: 'APK для телефона и планшета',
    lead: `Приложение ${android.version}, ${android.size}. Дневник встроен в него и обновляется вместе с новым APK. Без APK можно установить веб-приложение из Chrome.`,
    requirements: [
      ['Система', 'Android 7.0 или новее.'],
      ['Интернет', 'Нужен для регистрации, первого входа, синхронизации и погоды.'],
    ],
    action: <>
      <a className="btn" href={android.url} download="teacher-diary-android.apk">Скачать APK<DownloadIcon size={16} aria-hidden="true" /></a>
      <Button href={site.mobile} variant="ghost">Открыть веб-приложение</Button>
    </>,
    steps: [
      { title: 'Как установить APK', items: [
        'Если стоит прежнее приложение, сначала сохраните резервную копию или проверьте, что всё в облаке, и удалите его: новое поверх не установится.',
        'Скачайте APK и откройте его из уведомления о загрузке или папки «Загрузки».',
        'Если Android попросит, разрешите этому браузеру или файловому менеджеру устанавливать приложения.',
        'Нажмите «Установить», затем откройте «Дневник учителя».',
      ] },
      { title: 'Как установить без APK (Chrome)', items: [
        'Откройте мобильную версию.',
        'В меню браузера выберите «Добавить на главный экран» или «Установить приложение».',
        'Запускайте дневник по значку.',
      ] },
    ],
    shots: phoneShots,
    note: 'Снимки мобильной версии.',
  },
  {
    id: 'apple', icon: Apple, kind: 'Веб-приложение', title: 'iPhone и iPad', short: 'Значок на экране «Домой», без App Store',
    lead: 'Веб-приложение для устройств Apple: откройте его в Safari и добавьте на экран «Домой». App Store не нужен. На Mac пользуйтесь онлайн-версией.',
    requirements: [
      ['Устройство', 'iPhone или iPad с актуальной версией Safari и включённым JavaScript.'],
      ['Интернет', 'Нужен для регистрации, первого входа, синхронизации и погоды.'],
    ],
    action: <Button href={site.mobile}>Открыть веб-приложение</Button>,
    steps: [{ title: 'Как установить', items: [
      'Нажмите «Открыть веб-приложение». Если ссылка открылась не в Safari, скопируйте её и откройте в Safari.',
      'В Safari нажмите «Поделиться» → «На экран „Домой“». Если команды нет, найдите её в списке действий.',
      'Нажмите «Добавить»: iOS создаст значок на главном экране после вашего подтверждения.',
    ] }],
    shots: phoneShots,
    note: 'Снимки мобильной версии.',
  },
];

/** Без ссылки на установщик Windows не показывается. */
const platforms = allPlatforms.filter((p) => p.id !== 'windows' || win.url);

/** Схема вариантов доступа: каждый блок ведёт к своей платформе ниже. */
function AccessMap() {
  return (
    <nav className="wrap pb-16 md:pb-24" aria-label="Варианты доступа к дневнику">
      <div className="map">
        <p className="map-root"><BookMarked size={20} className="text-accent" aria-hidden="true" />{site.name}</p>
        <ul className="map-nodes" style={{ '--cols': platforms.length } as CSSProperties}>
          {platforms.map(({ id, icon: Icon, kind, title, short }) => (
            <li key={id}>
              <a className="card card-link map-node" href={`#${id}`}>
                <span className="flex items-center justify-between gap-3"><Icon size={24} className="text-accent" aria-hidden="true" /><ArrowDown size={16} className="text-muted" aria-hidden="true" /></span>
                <span className="mt-4 block text-xs tracking-[0.14em] text-muted uppercase">{kind}</span>
                <span className="mt-1 block text-lg font-semibold">{title}</span>
                <span className="mt-2 block text-sm text-muted">{short}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

function PlatformSection({ p, index }: { p: Platform; index: number }) {
  const mobile = p.shots[0].mobile;
  return (
    <Section id={p.id} index={`0${index + 1} · ${p.kind}`} title={p.title} lead={p.lead}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
        <div data-reveal>
          <div className="flex flex-wrap items-center gap-3">{p.action}</div>
          <h3 className="mt-8 text-lg font-semibold">Системные требования</h3>
          <dl className="mt-3 divide-y divide-line border-y border-line">
            {p.requirements.map(([k, v]) => (
              <div key={k} className="grid gap-1 py-3 sm:grid-cols-[110px_1fr]"><dt className="font-semibold">{k}</dt><dd className="text-muted">{v}</dd></div>
            ))}
          </dl>
          {p.steps.map((s) => (
            <details key={s.title} className="border-b border-line py-3">
              <summary className="flex min-h-8 cursor-pointer items-center justify-between gap-3 font-semibold">{s.title}<ArrowDown size={16} className="text-accent" aria-hidden="true" /></summary>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted">{s.items.map((x) => <li key={x}>{x}</li>)}</ol>
            </details>
          ))}
        </div>
        <div data-reveal>
          <div className={mobile ? 'mx-auto grid max-w-md grid-cols-2 gap-4' : 'grid gap-5'}>
            {p.shots.map((shot) => (
              <figure key={shot.src}>
                <Screenshot shot={shot} sizes="(max-width: 1024px) 90vw, 640px" />
                <figcaption className="mt-2 text-center text-sm text-muted">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-muted">{p.note} Данные демонстрационные.</p>
        </div>
      </div>
    </Section>
  );
}

export default function Download() {
  return (
    <>
      <PageIntro eyebrow="Версии приложения" title="Скачать" lead="Выберите, как пользоваться дневником: нажмите на нужный вариант на схеме." />
      <AccessMap />
      {platforms.map((p, i) => <PlatformSection key={p.id} p={p} index={i} />)}
      <Section id="versions" title="Версии и обновления">
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {versions.map((r, i) => (
            <details key={r.v} open={i === 0} className="py-4">
              <summary className="cursor-pointer"><b>{r.v}</b> · {r.title} <span className="text-muted">— {r.date}</span></summary>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">{r.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
