/* Boot. Scales the whole UI (rem) so one layout works on phones, tablets and 65" TVs. */
(function () {
  var T = window.TALIA;

  function fit() {
    var w = window.innerWidth || document.documentElement.clientWidth;
    var hgt = window.innerHeight || document.documentElement.clientHeight;
    var portrait = hgt > w * 1.05;
    var fs = portrait ? w / 24 : Math.min(w / 80, hgt / 45);
    fs = Math.max(9, Math.min(60, fs));
    document.documentElement.style.fontSize = fs + 'px';
    document.body.classList.toggle('portrait', portrait);
    document.body.classList.toggle('landscape', !portrait);
  }

  function boot() {
    T.applyLang();
    fit();
    window.addEventListener('resize', fit);
    window.addEventListener('orientationchange', fit);
    // no right-click menus / long-press selection for a toddler app
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    // Safety net: refuse to navigate away from the app (no external links exist, this guards against future mistakes).
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a') : null;
      if (a) e.preventDefault();
    }, true);
    document.addEventListener('visibilitychange', function () { if (document.hidden) T.voice.stop(); });
    T.nav.init();
    T.router.init();
    T.timekeeper.start();
    T.router.go('home');
    if (window.TOTI_BOOT) window.TOTI_BOOT();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
