// Hides events whose date has passed, even if nobody has edited the site
// since. (The site only rebuilds when someone saves a change.)
(function () {
  var n = new Date();
  var today = n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0');
  var list = document.querySelector('.event-list');
  if (!list) return;
  list.querySelectorAll('[data-date]').forEach(function (el) {
    if (el.getAttribute('data-date') < today) el.remove();
  });
  if (!list.querySelector('[data-date]')) {
    var empty = document.querySelector('.events__empty');
    if (empty) empty.hidden = false;
  }
})();

// Phone menu: shows the "Menu" button and opens/closes the list of links.
(function () {
  var header = document.querySelector('.site-header');
  var button = header && header.querySelector('.menu-toggle');
  var menu = document.getElementById('site-menu');
  if (!button || !menu) return;
  button.hidden = false;
  header.classList.add('has-menu-toggle');

  function setOpen(open) {
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('is-open', open);
  }
  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });
  // Escape closes the menu and puts focus back on the button.
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      button.focus();
    }
  });
  // Clicking anywhere outside the header closes it.
  document.addEventListener('click', function (e) {
    if (!header.contains(e.target)) setOpen(false);
  });
})();
