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
