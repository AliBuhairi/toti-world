/* Screen router with history, timers/listeners cleanup, and parental gating. */
(function () {
  var T = window.TALIA;
  T.screens = {};
  var stack = [];
  var cur = null;       // {def, ctl, entry}
  var appEl = null;

  function makeCtl() {
    var timers = [], listeners = [];
    return {
      later: function (fn, ms) { var id = setTimeout(fn, ms); timers.push(id); return id; },
      on: function (target, type, fn) { target.addEventListener(type, fn); listeners.push([target, type, fn]); },
      dispose: function () {
        timers.forEach(clearTimeout);
        listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2]); });
        timers = []; listeners = [];
      },
      onBack: null
    };
  }

  function gate(entry) {
    var n = entry.name, p = entry.params || {};
    if (T.timekeeper.locked() && n !== 'rest' && n !== 'pin' && n !== 'parent') return { name: 'rest', params: {} };
    if (p.sec && T.settings.sectionOn && !T.settings.sectionOn(p.sec)) return { name: 'home', params: {} };
    return entry;
  }

  function render() {
    var entry = stack[stack.length - 1];
    if (cur) { cur.ctl.dispose(); if (cur.def.leave) cur.def.leave(); }
    T.voice.stop();
    T.nav.scope = null;
    var def = T.screens[entry.name];
    var ctl = makeCtl();
    var el = def.render(entry.params || {}, ctl);
    appEl.innerHTML = '';
    el.classList.add('screen', 'screen-in');
    appEl.appendChild(el);
    cur = { def: def, ctl: ctl, entry: entry };
    if (def.after) def.after(el, entry.params || {}, ctl);
    if (T.nav.usingKeys) T.nav.focusFirst();
  }

  T.router = {
    init: function () { appEl = document.getElementById('app'); },
    currentName: function () { return cur ? cur.entry.name : ''; },
    go: function (name, params, opts) {
      opts = opts || {};
      var e = gate({ name: name, params: params || {} });
      if (e.name === 'home') stack = [];
      if (opts.replace && stack.length) stack.pop();
      stack.push(e);
      render();
    },
    back: function () {
      if (stack.length > 1) { stack.pop(); render(); } else this.go('home');
    },
    refresh: function () { if (stack.length) render(); },
    handleBack: function () {
      if (cur && cur.ctl.onBack && cur.ctl.onBack()) return true;
      if (this.currentName() === 'home' || this.currentName() === 'rest') return false;
      this.back();
      return true;
    }
  };
})();
