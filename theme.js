/* TECH HUB AL - add <script src="theme.js"></script> inside <head> of every unit page.
   Loads theme.css, picks the subject colour from the file name, adds the Dark / Light button. */
(function () {
  var d = document.documentElement, K = 'tha-mode', m;
  try { m = localStorage.getItem(K); } catch (e) {}
  if (m !== 'light' && m !== 'dark') m = (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  d.setAttribute('data-mode', m);
  var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'theme.css'; document.head.appendChild(l);
  var f = location.pathname.split('/').pop();
  var t = f.indexOf('sft') === 0 ? 'theme-sft' : f.indexOf('et-') === 0 ? 'theme-et' : 'theme-ict';
  document.addEventListener('DOMContentLoaded', function () {
    document.body.classList.add(t);
    var b = document.createElement('button');
    b.className = 'th-toggle';
    b.setAttribute('aria-label', 'Dark / Light මාරු කරන්න');
    b.innerHTML = '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
    b.onclick = function () {
      m = d.getAttribute('data-mode') === 'light' ? 'dark' : 'light';
      d.setAttribute('data-mode', m);
      try { localStorage.setItem(K, m); } catch (e) {}
    };
    document.body.appendChild(b);
  });
  function sync() { var v; try { v = localStorage.getItem(K); } catch (e) {} if (v === 'light' || v === 'dark') d.setAttribute('data-mode', v); }
  window.addEventListener('storage', function (e) { if (e.key === K) sync(); });
  window.addEventListener('pageshow', sync);
})();
