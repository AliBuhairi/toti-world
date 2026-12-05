/* Reusable UI components. */
(function () {
  var T = window.TALIA, h = T.h;

  var SVG = function (inner, extra) { return '<svg class="ico ' + (extra || '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + inner + '</svg>'; };
  var ST = ' fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';

  var ICONS = {
    speaker: SVG('<path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.8 5.8a9 9 0 010 12.4"' + ST.replace('stroke-width="3"', 'stroke-width="2.2"') + '/>'),
    speakerOff: SVG('<path d="M3 9v6h4l5 4V5L7 9H3z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"' + ST.replace('stroke-width="3"', 'stroke-width="2.2"') + '/>'),
    back: SVG('<path d="M15 5l-7 7 7 7"' + ST + '/>', 'ico-back'),
    next: SVG('<path d="M15 5l-7 7 7 7"' + ST + '/>', 'ico-next'),
    lock: SVG('<rect x="5" y="11" width="14" height="10" rx="3" fill="currentColor"/><path d="M8 11V8a4 4 0 018 0v3"' + ST.replace('stroke-width="3"', 'stroke-width="2.4"') + '/>'),
    star: SVG('<path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7-6.3-3.6-6.3 3.6 1.5-7L2 9.3l7-.8z" fill="currentColor"/>'),
    close: SVG('<path d="M6 6l12 12M18 6L6 18"' + ST + '/>'),
    home: SVG('<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" fill="currentColor"/>'),
    pause: SVG('<rect x="6" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.5" fill="currentColor"/>'),
    play: SVG('<path d="M7 4l13 8-13 8z" fill="currentColor"/>'),
    check: SVG('<path d="M5 12l5 5 9-10"' + ST + '/>'),
    redo: SVG('<path d="M20 12a8 8 0 11-3-6.2M20 4v5h-5"' + ST.replace('stroke-width="3"', 'stroke-width="2.6"') + '/>')
  };

  var UI = T.ui = {
    icons: ICONS,

    btn: function (o) {
      var b = h('button', { type: 'button', class: 'btn ' + (o.cls || ''), 'aria-label': o.aria || o.label || '' });
      if (o.icon) b.innerHTML = o.icon;
      if (o.label) b.appendChild(h('span', { class: 'btn-label', text: o.label }));
      if (o.onclick) b.addEventListener('click', function (e) { T.sfx.tap(); o.onclick(e); });
      if (o.auto) b.setAttribute('data-autofocus', '1');
      return b;
    },

    /** Speaker button. Shows an honest marker when the clip is NOT a human recording. */
    speaker: function (spec, o) {
      o = o || {};
      var recorded = !!(window.TALIA_AUDIO && window.TALIA_AUDIO[spec.key]);
      var avail = T.voice.available(spec) || recorded;
      var b = h('button', { type: 'button', class: 'btn speaker ' + (o.cls || '') + (avail ? '' : ' silent'), 'aria-label': o.aria || T.t('listen') });
      b.innerHTML = avail ? ICONS.speaker : ICONS.speakerOff;
      if (!recorded && T.settings.get('showPh') !== false) {
        b.appendChild(h('span', { class: 'ph-badge', text: avail ? T.t('ph') : T.t('phNone') }));
      }
      b.addEventListener('click', function () {
        T.sfx.tap();
        b.classList.add('speaking');
        T.voice.play(spec, function () { b.classList.remove('speaking'); });
        setTimeout(function () { b.classList.remove('speaking'); }, 2500);
        if (o.onplay) o.onplay();
      });
      if (o.auto) b.setAttribute('data-autofocus', '1');
      return b;
    },

    starBadge: function () {
      var el = h('button', { type: 'button', class: 'btn star-badge', 'aria-label': T.t('myStickers'), onclick: function () { T.sfx.tap(); T.router.go('stickers'); } });
      el.innerHTML = ICONS.star;
      el.appendChild(h('span', { class: 'star-count', text: String(T.progress.stars()) }));
      return el;
    },

    topbar: function (title, o) {
      o = o || {};
      var bar = h('div', { class: 'topbar' });
      bar.appendChild(UI.btn({ cls: 'round back-btn', icon: ICONS.back, aria: T.t('back'), onclick: o.onBack || function () { T.router.back(); } }));
      bar.appendChild(h('div', { class: 'topbar-title' }, [o.art ? T.art.node(o.art, 'tb-art') : null, h('span', { text: title })]));
      bar.appendChild(o.right || (o.noStars ? h('span', { class: 'tb-spacer' }) : UI.starBadge()));
      return bar;
    },

    /** Floating clouds + butterflies behind a screen. */
    decor: function () {
      var d = h('div', { class: 'decor', 'aria-hidden': 'true' });
      d.appendChild(T.art.node('cloud', 'dc dc-cloud1'));
      d.appendChild(T.art.node('cloud', 'dc dc-cloud2'));
      d.appendChild(T.art.node('butterfly', 'dc dc-bf1'));
      d.appendChild(T.art.node('butterfly', 'dc dc-bf2', { c: '' }));
      return d;
    },

    screen: function (theme, cls) {
      var s = h('div', { class: 'scr theme-' + (theme || 'pink') + ' ' + (cls || '') });
      s.appendChild(UI.decor());
      return s;
    },

    confetti: function () {
      var fx = document.getElementById('fx'), cols = ['#ff9ebb', '#ffd95e', '#7ed56f', '#6cc0f5', '#bfa6ff', '#ffa94d'];
      for (var i = 0; i < 28; i++) {
        var p = h('span', { class: 'confetti' });
        p.style.left = Math.round(Math.random() * 100) + '%';
        p.style.background = cols[i % cols.length];
        p.style.animationDelay = (Math.random() * 0.4).toFixed(2) + 's';
        p.style.animationDuration = (1.4 + Math.random() * 0.8).toFixed(2) + 's';
        fx.appendChild(p);
        (function (n) { setTimeout(function () { if (n.parentNode) n.parentNode.removeChild(n); }, 2400); })(p);
      }
    },

    /** Praise toast with mascot, confetti, sound and spoken encouragement. */
    celebrate: function (o) {
      o = o || {};
      var fx = document.getElementById('fx');
      var i = Math.floor(Math.random() * T.praise.length), p = T.praise[i];
      var el = h('div', { class: 'cele' }, [T.art.node('talia_cheer', 'cele-art'), h('div', { class: 'cele-text', text: o.text || T.L(p) })]);
      fx.appendChild(el);
      UI.confetti();
      if (o.big) T.sfx.win(); else T.sfx.good();
      if (!o.silent) T.voice.play({ key: T.lang + '/praise_' + (i + 1), text: T.L(p), lang: T.lang });
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, o.big ? 2600 : 1500);
    },

    /** Awards stars, refreshes any visible badge, and shows a sticker pop-up when one unlocks. */
    award: function (n) {
      var idx = T.progress.addStars(n);
      var badges = document.querySelectorAll('.star-count');
      for (var i = 0; i < badges.length; i++) { badges[i].textContent = String(T.progress.stars()); badges[i].parentNode.classList.add('pop'); (function (b) { setTimeout(function () { b.classList.remove('pop'); }, 600); })(badges[i].parentNode); }
      if (idx >= 0) UI.stickerPopup(idx);
      return idx;
    },

    stickerPopup: function (idx) {
      var fx = document.getElementById('fx');
      var el = h('div', { class: 'sticker-pop' }, [T.art.node(T.progress.STICKERS[idx], 'sp-art'), h('div', { class: 'sp-text', text: T.t('newSticker') })]);
      fx.appendChild(el);
      UI.confetti(); T.sfx.win();
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2800);
    },

    /** Big colourful card used for menus. */
    tile: function (o) {
      var b = h('button', { type: 'button', class: 'tile tile-' + (o.theme || 'pink') + (o.cls ? ' ' + o.cls : ''), 'aria-label': o.label });
      var art = h('span', { class: 'tile-art' });
      if (o.art) art.appendChild(T.art.node(o.art, '', { c: o.artColor }));
      else if (o.text) art.appendChild(h('span', { class: 'tile-text', text: o.text }));
      b.appendChild(art);
      b.appendChild(h('span', { class: 'tile-label', text: o.label }));
      b.addEventListener('click', function () { T.sfx.tap(); o.onclick(); });
      if (o.auto) b.setAttribute('data-autofocus', '1');
      return b;
    },

    dots: function (n, active) {
      var d = h('div', { class: 'dots', 'aria-hidden': 'true' });
      for (var i = 0; i < n; i++) d.appendChild(h('span', { class: 'dot' + (i === active ? ' on' : '') }));
      return d;
    },

    /** Horizontal swipe helper (touch). */
    swipe: function (el, onNext, onPrev) {
      var sx = null, sy = null;
      el.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
      el.addEventListener('touchend', function (e) {
        if (sx === null) return;
        var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
        if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
        // swiping left reveals "next" in LTR, "previous" in RTL
        var toNext = T.isRtl() ? dx > 0 : dx < 0;
        if (toNext) onNext(); else onPrev();
      }, { passive: true });
    }
  };

  T.strings.ph = { ar: 'صوت مؤقت', en: 'Placeholder voice' };
  T.strings.phNone = { ar: 'لا صوت', en: 'No sound' };
  T.strings.p_showPh = { ar: 'إظهار علامة «صوت مؤقت»', en: 'Show “placeholder voice” marks' };
})();
