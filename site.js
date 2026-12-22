// Mobile menu: open/close, Escape to close, focus returns to the menu button.
(function () {
  var btn = document.getElementById('nav-hamburger');
  var menu = document.getElementById('nav-dropdown');
  if (!btn || !menu) return;
  function set(open) {
    btn.classList.toggle('open', open);
    menu.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
  }
  btn.addEventListener('click', function () { set(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  // Close when keyboard focus leaves the menu, so it can't cover the focused item (WCAG 2.4.11).
  menu.addEventListener('focusout', function (e) { if (e.relatedTarget && e.relatedTarget !== btn && !menu.contains(e.relatedTarget)) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { set(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();
