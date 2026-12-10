/* Runs in <head> before first paint: marks JavaScript as available, picks the theme (the visitor's
   saved choice, else their system setting), wires the theme switch, and closes the mobile menu
   once a link in it is chosen. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var media = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  var saved = null;
  try { saved = localStorage.getItem('theme'); } catch (e) {}

  function apply(theme) {
    root.dataset.theme = theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0b0b0d' : '#ffffff');
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(theme === 'dark'));
  }
  apply(saved === 'light' || saved === 'dark' ? saved : (media && media.matches ? 'dark' : 'light'));
  document.addEventListener('DOMContentLoaded', function () { apply(root.dataset.theme); });
  // Follow the system while the visitor has not chosen.
  if (media && media.addEventListener) media.addEventListener('change', function (e) {
    var chosen = null;
    try { chosen = localStorage.getItem('theme'); } catch (err) {}
    if (!chosen) apply(e.matches ? 'dark' : 'light');
  });

  document.addEventListener('click', function (event) {
    if (!event.target.closest) return;
    var menuLink = event.target.closest('[popover] a');
    if (menuLink) { var menu = menuLink.closest('[popover]'); if (menu.hidePopover) menu.hidePopover(); }
    var button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    var swap = function () { apply(next); };
    try { localStorage.setItem('theme', next); } catch (e) {}
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(swap);
    else swap();
  });
})();
