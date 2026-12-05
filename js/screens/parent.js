/* Parent dashboard: progress, section access, screen-time limits, sound/language, safety statement, PIN and data. */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;

  function card(title, kids) {
    return h('section', { class: 'pcard' }, [h('h2', { text: title })].concat(kids));
  }
  function row(label, control) { return h('div', { class: 'prow' }, [h('span', { class: 'prow-label', text: label }), control]); }

  function toggle(on, onchange) {
    var b = h('button', { type: 'button', class: 'switch' + (on ? ' on' : ''), role: 'switch', 'aria-checked': on ? 'true' : 'false' }, [h('span', { class: 'knob' })]);
    b.addEventListener('click', function () {
      on = !on; b.classList.toggle('on', on); b.setAttribute('aria-checked', on ? 'true' : 'false'); T.sfx.tap(); onchange(on);
    });
    return b;
  }

  function choices(opts, current, onpick) {
    var wrap = h('div', { class: 'choices' }), btns = [];
    opts.forEach(function (o) {
      var b = h('button', { type: 'button', class: 'chip-btn' + (o.v === current ? ' on' : ''), text: o.t });
      b.addEventListener('click', function () { btns.forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); T.sfx.tap(); onpick(o.v); });
      btns.push(b); wrap.appendChild(b);
    });
    return wrap;
  }

  function min(sec) { return Math.round(sec / 60); }
  function hhmm(ts) { var d = new Date(ts), m = d.getMinutes(); return d.getHours() + ':' + (m < 10 ? '0' : '') + m; }

  T.screens.parent = {
    render: function (p, ctl) {
      var scr = UI.screen('lav', 'parent-scr');
      scr.appendChild(UI.topbar(T.t('p_title'), { noStars: true, onBack: function () { T.router.go('home'); } }));
      var body = h('div', { class: 'scroll pbody' });
      var data = T.progress.data;

      /* ---- progress ---- */
      var stats = h('div', { class: 'stats' }, [
        h('div', { class: 'stat' }, [h('b', { text: String(T.progress.stars()) }), h('span', { text: T.t('p_stars') })]),
        h('div', { class: 'stat' }, [h('b', { text: T.progress.stickersUnlocked() + '/' + T.progress.STICKERS.length }), h('span', { text: T.t('p_stickers') })]),
        h('div', { class: 'stat' }, [h('b', { text: min(T.progress.usageToday()) + ' ' + T.t('p_min') }), h('span', { text: T.t('p_today') })])
      ]);
      var week = h('div', { class: 'week', dir: 'ltr' });
      var days = T.progress.usageDays(7), mx = 1;
      days.forEach(function (d) { mx = Math.max(mx, d.sec); });
      days.forEach(function (d) {
        week.appendChild(h('div', { class: 'wk' }, [h('span', { class: 'wk-n', text: String(min(d.sec)) }), h('span', { class: 'wk-bar', style: 'height:' + (Math.max(0.3, d.sec / mx * 4.5)).toFixed(2) + 'rem' }), h('span', { class: 'wk-d', text: d.day.slice(8) })]));
      });
      var seenRows = h('div', { class: 'seen-list' });
      T.content.sections.forEach(function (sec) {
        var total = sec.stories ? sec.stories.length : T.content.items(sec).length;
        if (!total) return;
        var n = Math.min(total, T.progress.seenCount(sec.id));
        seenRows.appendChild(h('div', { class: 'seen-row' }, [h('span', { class: 'seen-name', text: T.L(sec.title) }), h('span', { class: 'bar' }, [h('span', { class: 'bar-in', style: 'width:' + Math.round(n / total * 100) + '%' })]), h('span', { class: 'seen-n', dir: 'ltr', text: n + '/' + total })]));
      });
      var gl = h('div', { class: 'game-list' });
      var gsec = T.content.get('games');
      gsec.games.forEach(function (g) {
        var s = data.games[g.id];
        gl.appendChild(h('div', { class: 'seen-row' }, [h('span', { class: 'seen-name', text: T.t(g.titleKey) }), h('span', { class: 'seen-n wide', dir: 'ltr', text: s ? (s.plays + ' ' + T.t('p_plays') + ' · ' + Math.round(s.correct / Math.max(1, s.total) * 100) + '% ' + T.t('p_accuracy')) : '—' })]));
      });
      var log = h('div', { class: 'log' });
      if (!data.log.length) log.appendChild(h('div', { class: 'muted', text: T.t('p_none') }));
      data.log.slice(-8).reverse().forEach(function (e) { log.appendChild(h('div', { class: 'log-row', dir: 'ltr', text: hhmm(e.t) + '  ·  ' + e.k + '  ·  ' + e.s + (e.l ? ' / ' + e.l : '') })); });
      body.appendChild(card(T.t('p_progress'), [stats, h('h3', { text: T.t('p_week') }), week, h('h3', { text: T.t('p_seen') }), seenRows, h('h3', { text: T.t('p_games') }), gl, h('h3', { text: T.t('p_recent') }), log]));

      /* ---- sections ---- */
      var secRows = [];
      T.content.sections.forEach(function (sec) {
        secRows.push(row(T.L(sec.title), toggle(T.settings.sectionOn(sec.id), function (on) { T.settings.setSection(sec.id, on); })));
      });
      body.appendChild(card(T.t('p_sections'), secRows));

      /* ---- screen time ---- */
      var bonus = h('button', { type: 'button', class: 'pill small', text: T.t('p_bonus') });
      bonus.addEventListener('click', function () { T.progress.addBonus(10); bonus.textContent = T.t('p_bonusDone'); T.sfx.good(); });
      body.appendChild(card(T.t('p_limit'), [
        choices([{ v: 0, t: T.t('p_off') }, { v: 15, t: '15' }, { v: 20, t: '20' }, { v: 30, t: '30' }, { v: 45, t: '45' }, { v: 60, t: '60' }], T.settings.get('limitMin'), function (v) { T.settings.set('limitMin', v); }),
        h('div', { class: 'muted', text: T.t('p_min') }), bonus
      ]));

      /* ---- language & sound ---- */
      var st = T.voice.status();
      var yn = function (b) { return b ? T.t('p_yes') : T.t('p_no'); };
      body.appendChild(card(T.t('p_language') + ' / ' + T.t('p_sound'), [
        choices([{ v: 'ar', t: 'العربية' }, { v: 'en', t: 'English' }], T.lang, function (v) { T.setLang(v); T.router.refresh(); }),
        row(T.t('p_voice'), toggle(T.settings.get('voice'), function (on) { T.settings.set('voice', on); })),
        row(T.t('p_autoplay'), toggle(T.settings.get('autoplay') !== false, function (on) { T.settings.set('autoplay', on); })),
        row(T.t('p_sfx'), toggle(T.settings.get('sfx'), function (on) { T.settings.set('sfx', on); })),
        row(T.t('p_showPh'), toggle(T.settings.get('showPh') !== false, function (on) { T.settings.set('showPh', on); })),
        h('h3', { text: T.t('p_audioStatus') }),
        row(T.t('p_recorded'), h('b', { dir: 'ltr', text: st.recorded + ' / ' + st.total })),
        row(T.t('p_tts'), h('b', { text: yn(st.tts) })),
        row(T.t('p_ttsEg'), h('b', { text: yn(st.egy) })),
        row(T.t('p_ttsAr'), h('b', { text: yn(st.ar) })),
        row(T.t('p_ttsEn'), h('b', { text: yn(st.en) })),
        h('div', { class: 'note', text: T.t('p_audioNote') })
      ]));

      /* ---- safety ---- */
      body.appendChild(card(T.t('p_safety'), ['p_s1', 'p_s2', 'p_s3', 'p_s4', 'p_s5', 'p_s6', 'p_s7'].map(function (k) {
        return h('div', { class: 'safe-row' }, [h('span', { class: 'safe-ico', html: UI.icons.check }), h('span', { text: T.t(k) })]);
      })));

      /* ---- pin & data ---- */
      var reset = h('button', { type: 'button', class: 'pill small alt', text: T.t('p_reset') });
      var armed = false;
      reset.addEventListener('click', function () {
        if (!armed) { armed = true; reset.textContent = T.t('p_resetConfirm'); ctl.later(function () { armed = false; reset.textContent = T.t('p_reset'); }, 4000); return; }
        T.progress.reset(); reset.textContent = T.t('p_resetDone'); armed = false;
      });
      var kids = [
        h('div', {}, [UI.btn({ cls: 'pill small', label: T.t('p_changePin'), onclick: function () { T.router.go('pin', { mode: 'change' }); } })]),
        h('div', {}, [reset])
      ];
      if (!T.store.persistent) kids.push(h('div', { class: 'note warn', text: T.t('p_storageWarn') }));
      body.appendChild(card(T.t('p_security'), kids));

      body.appendChild(h('div', { class: 'foot', dir: 'ltr' }, [h('div', { text: 'TOTI WORLD v' + T.version }), h('div', { text: T.t('p_tvNote') })]));
      body.appendChild(h('div', { class: 'exit-row' }, [UI.btn({ cls: 'pill', icon: UI.icons.home, label: T.t('p_exit'), onclick: function () { T.router.go('home'); } })]));

      scr.appendChild(body);
      return scr;
    }
  };
})();
