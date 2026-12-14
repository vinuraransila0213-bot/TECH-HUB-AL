/* TECH HUB AL - one-line theme loader. Add <script src="theme.js"></script> inside <head> of every unit page. */
(function () {
  var l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = 'theme.css';
  document.head.appendChild(l);
  var f = location.pathname.split('/').pop();
  var t = f.indexOf('sft') === 0 ? 'theme-sft' : f.indexOf('et-') === 0 ? 'theme-et' : 'theme-ict';
  document.addEventListener('DOMContentLoaded', function () { document.body.classList.add(t); });
})();
