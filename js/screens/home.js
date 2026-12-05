/* Home: mascot, language switch, stars, parent lock and the 8 big section tiles. */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;

  T.screens.home = {
    render: function () {
      var scr = UI.screen('home', 'home-scr');

      var top = h('div', { class: 'home-top' });
      top.appendChild(UI.btn({ cls: 'pill small', label: T.t('langBtn'), aria: 'Language', onclick: function () { T.setLang(T.otherLang()); T.router.refresh(); } }));
      top.appendChild(h('span', { class: 'grow' }));
      top.appendChild(UI.starBadge());
      top.appendChild(UI.btn({ cls: 'round small lock-btn', icon: UI.icons.lock, aria: T.t('parents'), onclick: function () { T.router.go('pin', { mode: T.settings.hasPin() ? 'enter' : 'create' }); } }));
      scr.appendChild(top);

      scr.appendChild(h('div', { class: 'hero' }, [
        T.art.node('talia_wave', 'hero-talia'),
        h('div', { class: 'hero-title' }, [h('h1', { text: T.t('appName') }), h('div', { class: 'hero-sub', text: T.t('appSub'), lang: T.otherLang() })]),
        T.art.node('mimi', 'hero-mimi')
      ]));

      var grid = h('div', { class: 'tiles home-tiles' });
      var first = true;
      T.content.sections.forEach(function (sec) {
        if (!T.settings.sectionOn(sec.id)) return;
        grid.appendChild(UI.tile({
          theme: sec.theme, art: sec.tileArt, text: sec.tileText, label: T.L(sec.title), auto: first,
          onclick: function () { T.openSection(sec); }
        }));
        first = false;
      });
      scr.appendChild(h('div', { class: 'scroll center' }, grid));
      return scr;
    }
  };
})();
