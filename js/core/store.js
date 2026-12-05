/* Persistent storage with an in-memory fallback (private mode / locked-down TV browsers). */
(function () {
  var T = window.TALIA;
  var mem = {};
  var persistent = (function () {
    try { var k = '__talia_t'; localStorage.setItem(k, k); localStorage.removeItem(k); return true; }
    catch (e) { return false; }
  })();

  function clone(v) { return v === undefined ? v : JSON.parse(JSON.stringify(v)); }

  T.store = {
    persistent: persistent,
    get: function (key, def) {
      try {
        var raw = persistent ? localStorage.getItem('talia.' + key) : mem[key];
        if (raw === null || raw === undefined) return clone(def);
        return JSON.parse(raw);
      } catch (e) { return clone(def); }
    },
    set: function (key, val) {
      var raw = JSON.stringify(val);
      try { if (persistent) localStorage.setItem('talia.' + key, raw); else mem[key] = raw; }
      catch (e) { mem[key] = raw; }
    },
    remove: function (key) {
      try { if (persistent) localStorage.removeItem('talia.' + key); } catch (e) {}
      delete mem[key];
    }
  };

  /* ---------- Parent settings ---------- */
  var DEFAULTS = {
    lang: 'ar',
    limitMin: 30,      // daily screen-time limit in minutes, 0 = no limit
    sfx: true,         // generated sound effects (no audio files needed)
    autoplay: true,    // stories read themselves and turn pages (one story, then stop)
    voice: true,       // spoken words
    pinHash: null,
    pinSalt: null,
    sections: {}       // id -> false when a parent has switched the section off
  };

  var data = T.store.get('settings', {});
  Object.keys(DEFAULTS).forEach(function (k) { if (data[k] === undefined) data[k] = clone(DEFAULTS[k]); });

  T.settings = {
    data: data,
    get: function (k) { return data[k]; },
    set: function (k, v) { data[k] = v; T.store.set('settings', data); },
    sectionOn: function (id) { return data.sections[id] !== false; },
    setSection: function (id, on) { data.sections[id] = !!on; T.store.set('settings', data); },
    hasPin: function () { return !!data.pinHash; },
    setPin: function (pin) {
      data.pinSalt = String(Math.floor(Math.random() * 1e9));
      data.pinHash = T.hash(data.pinSalt + ':' + pin);
      T.store.set('settings', data);
    },
    checkPin: function (pin) { return T.hash(data.pinSalt + ':' + pin) === data.pinHash; }
  };
})();
