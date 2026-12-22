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

// Copy buttons beside the email address, for visitors without an email app.
(function () {
  document.querySelectorAll('.email-row').forEach(function (row) {
    var addr = row.querySelector('.email-addr');
    var btn = row.querySelector('.copy-btn');
    var word = row.querySelector('.copy-word');
    var status = row.querySelector('[role="status"]');
    var timer;
    if (!navigator.clipboard) return;
    btn.hidden = false;
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(addr.textContent).then(function () {
        word.textContent = 'Copied';
        status.textContent = 'Email address copied';
        clearTimeout(timer);
        timer = setTimeout(function () { word.textContent = 'Copy'; status.textContent = ''; }, 3000);
      }).catch(function () {
        window.getSelection().selectAllChildren(addr);
        status.textContent = 'Could not copy. The address is selected.';
      });
    });
  });
})();
