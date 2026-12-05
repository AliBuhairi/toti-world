/* Learning progress, stars, stickers and daily screen-time. All stored locally on the device only. */
(function () {
  var T = window.TALIA;
  var STARS_PER_STICKER = 8;
  var STICKERS = ['rainbow', 'butterfly', 'flower', 'sun', 'cat', 'rabbit', 'ladybug', 'balloon', 'icecream', 'kite', 'crown', 'gift'];

  var data = T.store.get('progress', { stars: 0, seen: {}, games: {}, log: [], usage: {}, bonus: {} });
  if (!data.usage) data.usage = {};
  if (!data.bonus) data.bonus = {};
  function save() { T.store.set('progress', data); }

  function stickersFor(stars) { return Math.min(STICKERS.length, Math.floor(stars / STARS_PER_STICKER)); }

  T.progress = {
    data: data,
    STICKERS: STICKERS,
    STARS_PER_STICKER: STARS_PER_STICKER,

    stars: function () { return data.stars; },
    stickersUnlocked: function () { return stickersFor(data.stars); },

    /** Adds stars; returns the index of a newly unlocked sticker or -1. */
    addStars: function (n) {
      var before = stickersFor(data.stars);
      data.stars += n;
      save();
      var after = stickersFor(data.stars);
      return after > before ? after - 1 : -1;
    },

    /** Marks an item as seen. Returns true the first time. */
    seen: function (sectionId, itemId) {
      var k = sectionId + ':' + itemId;
      var first = !data.seen[k];
      data.seen[k] = (data.seen[k] || 0) + 1;
      if (first) this.log('seen', sectionId, itemId);
      save();
      return first;
    },
    seenCount: function (sectionId) {
      var n = 0, p = sectionId + ':';
      for (var k in data.seen) if (k.indexOf(p) === 0) n++;
      return n;
    },

    game: function (gameId, correct, total) {
      var g = data.games[gameId] || { plays: 0, correct: 0, total: 0, best: 0 };
      g.plays++; g.correct += correct; g.total += total; g.best = Math.max(g.best, correct);
      data.games[gameId] = g;
      this.log('game', gameId, correct + '/' + total);
      save();
    },

    log: function (kind, section, label) {
      data.log.push({ t: Date.now(), k: kind, s: section, l: label });
      if (data.log.length > 40) data.log = data.log.slice(-40);
    },

    reset: function () {
      data.stars = 0; data.seen = {}; data.games = {}; data.log = [];
      save();
    },

    /* ----- screen time ----- */
    usageAdd: function (sec) {
      var d = T.today();
      data.usage[d] = (data.usage[d] || 0) + sec;
      if (data.usage[d] % 15 === 0) save();
    },
    usageToday: function () { return data.usage[T.today()] || 0; },
    usageDays: function (n) {
      var out = [];
      for (var i = n - 1; i >= 0; i--) { var d = T.today(-i); out.push({ day: d, sec: data.usage[d] || 0 }); }
      return out;
    },
    addBonus: function (min) { var d = T.today(); data.bonus[d] = (data.bonus[d] || 0) + min; save(); },
    bonusToday: function () { return data.bonus[T.today()] || 0; },
    flush: save
  };

  /* Keeps the usage counter honest: only counts while the page is visible and not in the parent area. */
  T.timekeeper = {
    limitSeconds: function () {
      var m = T.settings.get('limitMin');
      return m > 0 ? (m + T.progress.bonusToday()) * 60 : 0;
    },
    locked: function () {
      var lim = this.limitSeconds();
      return lim > 0 && T.progress.usageToday() >= lim;
    },
    remainingMin: function () {
      var lim = this.limitSeconds();
      return lim > 0 ? Math.max(0, Math.ceil((lim - T.progress.usageToday()) / 60)) : null;
    },
    start: function () {
      var self = this;
      setInterval(function () {
        if (document.hidden) return;
        var name = T.router.currentName();
        if (name === 'parent' || name === 'pin' || name === 'rest') return;
        T.progress.usageAdd(1);
        if (self.locked()) T.router.go('rest', {}, { replace: true });
      }, 1000);
      window.addEventListener('pagehide', function () { T.progress.flush(); });
    }
  };
})();
