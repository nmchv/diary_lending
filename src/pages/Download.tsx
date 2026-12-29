import { Apple, Download as DownloadIcon, Globe, Monitor, Smartphone, ArrowDown, BookMarked, type LucideIcon } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import { Gallery } from '../components/Gallery';
import { Button, PageIntro, Section } from '../components/ui';
import { downloads, site } from '../config';
import type { Shot } from '../content/features';
import { versions } from '../content/versions';

const { windows: win, android } = downloads;

type Platform = {
  id: string; icon: LucideIcon; title: string; short: string; lead: string;
  requirements: [string, string][]; action: ReactNode; steps: { title: string; items: string[] }[]; shots: Shot[]; note: string;
};

const desktop = (src: string, caption: string): Shot => ({ src, caption, alt: caption });
const phone = (src: string, caption: string): Shot => ({ src, caption, alt: caption, mobile: true });
const phoneShots = [phone('m-home', 'Расписание на день'), phone('m-lesson', 'Карточка урока')];

/** Порядок здесь — это порядок и на схеме, и на странице. */
const allPlatforms: Platform[] = [
  {
    id: 'online', icon: Globe, title: 'Онлайн-версия', short: 'Открывается сразу, без установки',
    lead: 'Дневник работает прямо на сайте: войдите в аккаунт с любого компьютера. Здесь всегда самая новая версия. Подходит и для Linux.',
    requirements: [
      ['Браузер', 'Актуальный Chrome, Edge, Firefox, Яндекс Браузер или Safari с включённым JavaScript.'],
      ['Интернет', 'Нужен для регистрации, первого входа, синхронизации и погоды.'],
    ],
    action: <>
      <Button href={site.app}>Открыть дневник</Button>
      <p className="text-sm text-muted">Адрес сайта: <a className="link" href={site.app} target="_blank" rel="noopener noreferrer">{site.app.replace('https://', '')}</a></p>
    </>,
    steps: [],
    shots: [desktop('home', 'Расписание'), desktop('lesson', 'Урок'), desktop('grades', 'Оценки'), desktop('stats', 'Статистика')],
    note: 'Снимки веб-версии.',
  },
  {
    id: 'windows', icon: Monitor, title: 'Windows', short: 'Для компьютера',
    lead: `Дневник для компьютера, установщик ${win.size}. Это прежняя сборка: дневник ${win.version} от ${win.built}, сама не обновляется. Новая W1.0 в загрузки ещё не выложена, свежий дневник открывается в браузере.`,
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
    shots: [desktop('planning', 'Планирование'), desktop('students', 'Ученики'), desktop('reports', 'Отчёты')],
    note: 'Снимки интерфейса дневника из веб-версии; в прежней сборке для Windows он может отличаться.',
  },
  {
    id: 'android', icon: Smartphone, title: 'Android', short: 'Для телефона и планшета',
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
    id: 'apple', icon: Apple, title: 'Apple', short: 'iPhone, iPad и Mac',
    lead: 'Одно веб-приложение для iOS, iPadOS и macOS: откройте его в Safari и добавьте значок на устройство. App Store не нужен.',
    requirements: [
      ['Устройство', 'iPhone, iPad или Mac с актуальной версией Safari. Для значка в Dock на Mac нужна macOS Sonoma 14 или новее.'],
      ['Интернет', 'Нужен для регистрации, первого входа, синхронизации и погоды.'],
    ],
    // сайт дневника сам открывает мобильный вид на телефоне и полный на iPad и Mac
    action: <Button href={site.app}>Открыть веб-приложение</Button>,
    steps: [{ title: 'Как установить', items: [
      'Нажмите «Открыть веб-приложение». Если ссылка открылась не в Safari, скопируйте её и откройте в Safari.',
      'На iPhone и iPad нажмите «Поделиться» → «На экран „Домой“» → «Добавить».',
      'На Mac выберите в меню Safari «Файл» → «Добавить в Dock».',
    ] }],
    shots: [...phoneShots, desktop('home', 'На iPad и Mac')],
    note: 'Снимки мобильной и веб-версии.',
  },
];

/** Без ссылки на установщик Windows не показывается. */
const platforms = allPlatforms.filter((p) => p.id !== 'windows' || win.url);

function MapNode({ p }: { p: Platform }) {
  const Icon = p.icon;
  return (
    <a className="card card-link map-node" href={`#${p.id}`}>
      <span className="flex items-center justify-between gap-3"><Icon size={24} className="text-accent" aria-hidden="true" /><ArrowDown size={16} className="text-muted" aria-hidden="true" /></span>
      <span className="mt-4 block text-lg font-semibold">{p.title}</span>
      <span className="mt-2 block text-sm text-muted">{p.short}</span>
    </a>
  );
}

/** Схема вариантов доступа: онлайн-версия отдельной полосой, под ней дерево устройств; каждый блок ведёт вниз к своему разделу. */
function AccessMap() {
  const [online, ...devices] = platforms;
  const OnlineIcon = online.icon;
  return (
    <nav className="wrap pb-16 md:pb-24" aria-label="Варианты доступа к дневнику">
      <a className="card card-link map-online" href={`#${online.id}`}>
        <OnlineIcon size={28} className="shrink-0 text-accent" aria-hidden="true" />
        <span className="min-w-0 flex-1"><span className="block text-lg font-semibold">{online.title}</span><span className="block text-sm text-muted">{online.short}</span></span>
        <ArrowDown size={16} className="shrink-0 text-muted" aria-hidden="true" />
      </a>
      <p className="map-root"><BookMarked size={20} className="text-accent" aria-hidden="true" />Для вашего устройства</p>
      <ul className="map-nodes" style={{ '--cols': devices.length } as CSSProperties}>
        {devices.map((p) => <li key={p.id}><MapNode p={p} /></li>)}
      </ul>
    </nav>
  );
}

function PlatformSection({ p, index }: { p: Platform; index: number }) {
  return (
    <Section id={p.id} index={`0${index + 1}`} title={p.title} lead={p.lead}>
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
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
        <div className="min-w-0" data-reveal>
          <Gallery shots={p.shots} label={`Снимки: ${p.title}`} />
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
