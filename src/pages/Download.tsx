import { Download as DownloadIcon, Globe, Laptop, Monitor, Smartphone } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button, PageIntro, Section } from '../components/ui';
import { downloads, site } from '../config';
import { versions } from '../content/versions';

function Platform({ icon, title, status, ready, text, action }: { icon: ReactNode; title: string; status: string; ready?: boolean; text: string; action?: ReactNode }) {
  return (
    <article className="card flex flex-col p-6" data-reveal>
      <div className="flex items-center justify-between gap-3">
        <span className="text-accent">{icon}</span>
        <span className={`status ${ready ? 'status-ready' : ''}`}>{status}</span>
      </div>
      <h3 className="mt-5 text-xl font-semibold">{title}</h3>
      <p className="mt-2 mb-6 text-muted">{text}</p>
      {action && <div className="mt-auto">{action}</div>}
    </article>
  );
}

const Steps = ({ title, items }: { title: string; items: string[] }) => (
  <div className="card p-6" data-reveal>
    <h3 className="text-lg font-semibold">{title}</h3>
    <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted">{items.map((s) => <li key={s}>{s}</li>)}</ol>
  </div>
);

export default function Download() {
  const win = downloads.windows;
  const android = downloads.android;
  return (
    <>
      <PageIntro eyebrow="Версии приложения" title="Скачать" lead="Дневник работает в браузере без установки. Для Windows есть отдельная программа." />
      <Section title="Платформы">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Platform ready status="Доступно" icon={<Globe aria-hidden="true" />} title="Веб-версия"
            text="Любой компьютер с современным браузером. Всегда самая новая версия."
            action={<Button href={site.app}>Открыть дневник</Button>} />
          {win.url && (
            <Platform ready status="Доступно" icon={<Monitor aria-hidden="true" />} title="Windows"
              text={`Установщик, ${win.size}. Это прежняя сборка: дневник ${win.version} от ${win.built}, сама не обновляется. Новая W1.0 в загрузки ещё не выложена, свежий дневник открывается в браузере.`}
              action={<a className="btn" href={win.url} download="Setup.1.0.0.exe">Скачать для Windows (.exe)<DownloadIcon size={16} aria-hidden="true" /></a>} />
          )}
          <Platform ready status="Веб-приложение" icon={<Smartphone aria-hidden="true" />} title="iPhone и iPad"
            text="Откройте приложение в Safari, затем добавьте его на экран «Домой». App Store не нужен; создание ярлыка нужно подтвердить в Safari."
            action={<Button href={site.mobile} variant="ghost">Открыть веб-приложение</Button>} />
          <Platform ready status="APK и веб-версия" icon={<Smartphone aria-hidden="true" />} title="Android"
            text={`APK ${android.version}, ${android.size}. Дневник встроен в приложение и обновляется вместе с новым APK; также можно установить её как PWA без APK.`}
            action={<div className="grid gap-3">
              <a className="btn" href={android.url} download="teacher-diary-android.apk">Скачать APK<DownloadIcon size={16} aria-hidden="true" /></a>
              <Button href={site.mobile} variant="ghost">Открыть веб-приложение</Button>
            </div>} />
          <Platform status="Нет сборки" icon={<Laptop aria-hidden="true" />} title="macOS и Linux"
            text="Отдельной программы нет. Пользуйтесь веб-версией." />
        </div>
      </Section>
      <Section title="Как установить">
        <div className="grid gap-5 md:grid-cols-3">
          <Steps title="Windows" items={[
            'Скачайте установщик и запустите его.',
            'Файл не имеет цифровой подписи, поэтому Windows может показать предупреждение SmartScreen. Если скачали файл по ссылке с этой страницы, нажмите «Подробнее» → «Выполнить в любом случае».',
            'Войдите в аккаунт или зарегистрируйтесь.',
          ]} />
          <Steps title="Android APK" items={[
            'Если стоит прежнее приложение, сначала сохраните резервную копию или проверьте, что всё в облаке, и удалите его: новое поверх не установится.',
            'Скачайте APK и откройте его из уведомления о загрузке или папки «Загрузки».',
            'Если Android попросит, разрешите этому браузеру или файловому менеджеру устанавливать приложения.',
            'Нажмите «Установить», затем откройте «Дневник учителя».',
          ]} />
          <Steps title="Android (Chrome)" items={[
            'Откройте мобильную версию.',
            'В меню браузера выберите «Добавить на главный экран» или «Установить приложение».',
            'Запускайте дневник по значку.',
          ]} />
          <Steps title="iPhone (Safari)" items={[
            'Нажмите «Открыть веб-приложение» выше. Если ссылка открылась не в Safari, скопируйте её и откройте в Safari.',
            'В Safari нажмите «Поделиться» → «На экран „Домой“». Если команды нет, найдите её в списке действий.',
            'Нажмите «Добавить»: iOS создаст значок на главном экране после вашего подтверждения.',
          ]} />
        </div>
      </Section>
      <Section title="Системные требования">
        <dl className="max-w-3xl divide-y divide-line border-y border-line">
          {[
            ['Веб-версия', 'Актуальный Chrome, Edge, Firefox, Яндекс Браузер или Safari с включённым JavaScript.'],
            ['Android APK', 'Android 7.0 или новее.'],
            ['Windows', 'Windows 10 или 11, 64-разрядная.'],
            ['Интернет', 'Нужен для регистрации, первого входа, синхронизации и погоды.'],
          ].map(([k, v]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr]"><dt className="font-semibold">{k}</dt><dd className="text-muted">{v}</dd></div>
          ))}
        </dl>
      </Section>
      <Section title="Версии и обновления">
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
