# Сайт проекта «Дневник учителя» — diary.nmchv.ru

React + TypeScript + Vite + Tailwind CSS + Lucide. Статический сайт для GitHub Pages, без сервера и баз данных.

```bash
npm install
npm run dev      # разработка, http://localhost:5173
npm run build    # проверка типов, сборка и готовый HTML всех страниц в dist/
npm run preview
```

## Где менять содержимое

| Файл | Что внутри |
|---|---|
| `src/config.ts` | адреса приложения, ссылки на Windows и Android APK, **анкеты**, контакты |
| `src/content/features.ts` | возможности и подписи к скриншотам |
| `src/content/trial.ts` | апробация: цель, задачи, этапы, даты, описание исследования |
| `src/content/results.ts` | результаты (пустые разделы скрыты) |
| `src/content/versions.ts` | журнал версий |
| `public/screens/` | скриншоты приложения (на демонстрационных данных) |

Пустая ссылка на анкету показывается как «Анкета появится позже».

На странице `/download/` установщик Windows скачивается из релиза GitHub; кнопка в разделе Apple открывает дневник (на телефоне он сам переходит на мобильный вид), а на Android можно скачать APK или открыть сайт как PWA. На iOS сайт не может создать значок автоматически — пользователь подтверждает «На экран Домой» в Safari.

APK для Android лежит в `public/downloads/teacher-diary-android.apk`; Vite публикует его по адресу `/downloads/teacher-diary-android.apk`. Сборку и подпись APK выполняет репозиторий `teacher_diary` (`android/app/build.sh`); после этого замените файл здесь и обновите версию и размер в `src/config.ts`.

## Заполнить перед началом апробации
- [ ] ссылки на входную, промежуточную и итоговую анкеты (`src/config.ts`)
- [ ] даты этапов и описание исследования (`src/content/trial.ts`)
- [ ] проверить формулировки цели и задач

## Публикация
1. Settings → Pages → Source: **GitHub Actions**. Каждый push в `main` публикует сайт.
2. Settings → Pages → Custom domain: `www.diary.nmchv.ru`, затем **Enforce HTTPS**.
3. DNS: `www.diary` — CNAME на `nmchv.github.io`; для `diary.nmchv.ru` без `www` — A-записи GitHub Pages
   (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`), тогда GitHub перенаправит на `www`.

Файл `CNAME` в корне и `public/CNAME` должны совпадать с доменом в `src/config.ts` и `public/robots.txt`.
