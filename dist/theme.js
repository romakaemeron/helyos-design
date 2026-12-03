/* Helyos design system 0.1.0 – GENERATED from tokens/tokens.json by scripts/build.mjs. Do not edit; change the source and rebuild.
   Inline this in <head> BEFORE the stylesheet so the page never flashes the wrong theme.
   Follows the device (dark mode, "increase contrast") unless the visitor picked one,
   which is stored under localStorage "helyos-theme". */
(function () {
  var m = function (q) { return window.matchMedia && matchMedia(q).matches; };
  var saved = null; try { saved = localStorage.getItem('helyos-theme'); } catch (e) {}
  var dark = m('(prefers-color-scheme: dark)'), more = m('(prefers-contrast: more)');
  document.documentElement.dataset.theme = saved || (more ? (dark ? 'contrast-dark' : 'contrast') : (dark ? 'dark' : 'light'));
  window.helyosSetTheme = function (id) {
    document.documentElement.dataset.theme = id;
    try { id ? localStorage.setItem('helyos-theme', id) : localStorage.removeItem('helyos-theme'); } catch (e) {}
  };
})();
