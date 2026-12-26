/* Тема сайта: тёмная (по умолчанию) и светлая. Выбор хранится в cookie nmchv-theme
   на домене .nmchv.ru — общей с nmchv.ru — и дублируется в localStorage. */
(function () {
  var KEY = 'nmchv-theme';
  var root = document.documentElement;
  function stored() {
    var m = document.cookie.match(/(?:^|; )nmchv-theme=(light|dark)/);
    if (m) return m[1];
    try { return localStorage.getItem(KEY) === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; }
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fa' : '#08090b');
  }
  apply(stored());
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-theme-toggle]')) return;
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    var shared = /(^|\.)nmchv\.ru$/.test(location.hostname) ? '; Domain=.nmchv.ru' : '';
    document.cookie = KEY + '=' + next + shared + '; Path=/; Max-Age=31536000; SameSite=Lax';
    try { localStorage.setItem(KEY, next); } catch (err) {}
    apply(next);
  });
})();
