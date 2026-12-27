/**
 * Все ссылки и контакты сайта — в одном файле.
 * Пустая строка означает «ещё нет»: кнопка или блок сами скрываются
 * или показываются как «появится позже».
 */
export const site = {
  name: 'Дневник учителя',
  url: 'https://www.diary.nmchv.ru',
  app: 'https://www.teacher.nmchv.ru',
  mobile: 'https://www.teacher.nmchv.ru/m/',
  main: 'https://www.nmchv.ru',
};

export const downloads = {
  // Установщик берётся из релиза GitHub v1.0.0-app: это прежняя сборка. Когда выложите W1.0, замените адрес, версию и дату.
  windows: {
    url: 'https://github.com/nmchv/teacher_diary/releases/download/v1.0.0-app/Setup.1.0.0.exe',
    size: '83 МБ',
    version: '6.1',
    built: '24 декабря 2026',
  },
  android: {
    url: '/downloads/teacher-diary-android.apk',
    size: '1,6 МБ',
    version: 'A1.0',
  },
};

/** Ссылки на анкеты апробации. Вставьте адреса, когда формы будут готовы. */
export const surveys = {
  entry: '',
  middle: '',
  final: '',
};

export const contacts = {
  developer: 'Алексей Немичев',
  telegram: 'https://t.me/a_nemichev',
  telegramName: '@a_nemichev',
  github: 'https://github.com/nmchv',
  feedbackForm: 'https://www.forms.nmchv.ru/form/TERRA12Q',
};
