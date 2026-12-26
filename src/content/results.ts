/**
 * Результаты апробации. Добавляйте только реальные данные:
 * каждый раздел появляется на странице, как только его массив не пуст.
 */
export const results: {
  metrics: { value: string; label: string }[];
  charts: { title: string; unit: string; items: { label: string; value: number }[] }[];
  surveys: { title: string; summary: string }[];
  reviews: { text: string; author: string }[];
  conclusions: string[];
} = {
  metrics: [],   // { value: '…', label: 'участников' }
  charts: [],    // { title: '…', unit: '%', items: [{ label: '…', value: 0 }] }
  surveys: [],   // { title: 'Входная анкета', summary: '…' }
  reviews: [],   // { text: '…', author: 'учитель …' } — только с согласия автора
  conclusions: [],
};
