import type { ComponentType } from 'react';
import { Layout } from './components/Layout';
import { Button, PageIntro } from './components/ui';
import Download from './pages/Download';
import Features from './pages/Features';
import Feedback from './pages/Feedback';
import Home from './pages/Home';
import Results from './pages/Results';
import Trial from './pages/Trial';

export const routes: Record<string, { title: string; description: string; keywords: string; page: ComponentType }> = {
  '/': { title: 'Дневник учителя — расписание, уроки, оценки и посещаемость', description: 'Цифровой дневник для учителя и репетитора: расписание, классы, уроки, оценки, посещаемость, планирование и статистика.', keywords: 'дневник учителя, расписание уроков, оценки, посещаемость, классный журнал, репетитор, планирование, статистика', page: Home },
  '/features/': { title: 'Возможности — Дневник учителя', description: 'Функции дневника учителя по разделам, со снимками интерфейса и примерами использования.', keywords: 'возможности дневника учителя, функции, расписание, оценки, посещаемость', page: Features },
  '/download/': { title: 'Скачать — Дневник учителя', description: 'Онлайн-версия, приложения для Windows и Android, веб-приложение для устройств Apple: ссылки, требования и установка.', keywords: 'скачать дневник учителя, приложение Windows, Android, веб-версия', page: Download },
  '/trial/': { title: 'Апробация — Дневник учителя', description: 'Цели апробации, этапы, анкеты и инструкция для участников.', keywords: 'апробация дневника учителя, тестирование, анкеты', page: Trial },
  '/results/': { title: 'Результаты апробации — Дневник учителя', description: 'Показатели, результаты анкетирования, отзывы и выводы по итогам апробации.', keywords: 'результаты апробации, показатели, отзывы', page: Results },
  '/feedback/': { title: 'Обратная связь — Дневник учителя', description: 'Связь с разработчиком: ошибки, предложения и форма обратной связи.', keywords: 'обратная связь, ошибки, предложения', page: Feedback },
};

function NotFound() {
  return <PageIntro eyebrow="404" title="Страница не найдена" lead="Возможно, адрес изменился."><div className="mt-8"><Button href="/">На главную</Button></div></PageIntro>;
}

export function App({ path }: { path: string }) {
  const Page = routes[path]?.page ?? NotFound;
  return <Layout path={path}><Page /></Layout>;
}
