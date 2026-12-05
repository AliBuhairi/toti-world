/* Shown when today's screen-time limit is reached. Only a parent (PIN) can continue. */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;
  T.screens.rest = {
    render: function (p, ctl) {
      var scr = UI.screen('lav', 'rest-scr');
      scr.appendChild(h('div', { class: 'rest-box' }, [
        T.art.node('mimi_sleep', 'rest-mimi'),
        h('div', { class: 'zzz', text: 'Z z z' }),
        h('h1', { text: T.t('rest_title') }),
        h('p', { text: T.t('rest_sub') }),
        UI.btn({ cls: 'round small lock-btn', icon: UI.icons.lock, aria: T.t('parents'), onclick: function () { T.router.go('pin', { mode: T.settings.hasPin() ? 'enter' : 'create' }); } })
      ]));
      ctl.later(function () { T.voice.play({ key: T.lang + '/rest', text: T.t('rest_title'), lang: T.lang }); }, 400);
      return scr;
    }
  };
})();
