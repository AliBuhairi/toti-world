/* Parent PIN gate. Modes: 'enter' (verify), 'create' (first use), 'change' (already inside the parent area). */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;
  var fails = 0, lockUntil = 0;

  T.screens.pin = {
    render: function (p, ctl) {
      var mode = p.mode || 'enter';
      var scr = UI.screen('lav', 'pin-scr');
      scr.appendChild(UI.topbar(T.t('parents'), { noStars: true, art: null }));
      var entered = '', first = null;
      var msg = h('div', { class: 'pin-msg' });
      var dots = h('div', { class: 'pin-dots', dir: 'ltr' });
      var pad = h('div', { class: 'keypad', dir: 'ltr' });

      function prompt() {
        var key = mode === 'enter' ? 'pin_enter' : (first === null ? (mode === 'change' ? 'pin_new' : 'pin_create') : 'pin_confirm');
        msg.className = 'pin-msg'; msg.textContent = T.t(key);
      }
      function paint() {
        dots.innerHTML = '';
        for (var i = 0; i < 4; i++) dots.appendChild(h('span', { class: 'pdot' + (i < entered.length ? ' on' : '') }));
      }
      function flash(key) {
        msg.className = 'pin-msg bad'; msg.textContent = T.t(key);
        dots.classList.remove('shake'); void dots.offsetWidth; dots.classList.add('shake');
        T.sfx.oops();
      }
      function complete() {
        var pin = entered; entered = ''; paint();
        if (mode === 'enter') {
          if (Date.now() < lockUntil) { flash('pin_wait'); return; }
          if (T.settings.checkPin(pin)) { fails = 0; T.router.go('parent', {}, { replace: true }); }
          else {
            fails++;
            if (fails >= 5) { lockUntil = Date.now() + 60000; fails = 0; flash('pin_wait'); } else flash('pin_wrong');
          }
          return;
        }
        if (first === null) { first = pin; prompt(); return; }
        if (first !== pin) { first = null; flash('pin_mismatch'); ctl.later(prompt, 1800); return; }
        T.settings.setPin(pin);
        if (mode === 'change') T.router.back(); else T.router.go('parent', {}, { replace: true });
      }
      function press(d) {
        if (entered.length >= 4) return;
        entered += d; paint();
        if (entered.length === 4) ctl.later(complete, 150);
      }
      function del() { if (entered.length) { entered = entered.slice(0, -1); paint(); return true; } return false; }

      ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'x'].forEach(function (k) {
        if (k === 'x') { pad.appendChild(h('span', { class: 'key-gap' })); return; }
        var b = k === 'del'
          ? UI.btn({ cls: 'key del', icon: UI.icons.close, aria: T.t('pin_del'), onclick: del })
          : UI.btn({ cls: 'key', label: k, onclick: function () { press(k); } });
        if (k === '5') b.setAttribute('data-autofocus', '1');
        pad.appendChild(b);
      });

      ctl.on(document, 'keydown', function (e) {
        var d = null;
        if (e.keyCode >= 48 && e.keyCode <= 57) d = String(e.keyCode - 48);
        else if (e.keyCode >= 96 && e.keyCode <= 105) d = String(e.keyCode - 96);
        if (d !== null) { press(d); e.preventDefault(); }
      });
      ctl.onBack = function () { return del(); };

      scr.appendChild(h('div', { class: 'pin-box' }, [T.art.node('mimi', 'pin-mimi'), msg, dots, pad]));
      prompt(); paint();
      return scr;
    }
  };
})();
