/* One-word-at-a-time card viewer, used by Animals, Colors, Garden words, Arabic letters, English ABC and Everyday Words. */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;

  function groupOf(sec, id) {
    if (!sec.groups) return null;
    for (var i = 0; i < sec.groups.length; i++) if (sec.groups[i].id === id) return sec.groups[i];
    return null;
  }

  T.screens.cards = {
    render: function (p, ctl) {
      var sec = T.content.get(p.sec);
      var grp = p.group ? groupOf(sec, p.group) : null;
      var items = grp ? grp.items : T.content.items(sec);
      var idx = T.clamp(p.index || 0, 0, items.length - 1);
      var primary = sec.only || T.lang;
      var secondary = sec.only ? T.otherLang() : T.otherLang();
      var scr = UI.screen(sec.theme, 'cards-scr');
      scr.appendChild(UI.topbar(grp ? T.L(grp.title) : T.L(sec.title), { art: grp ? grp.art : sec.tileArt }));

      var stage = h('div', { class: 'card-stage' });
      var controls = h('div', { class: 'card-controls' });
      var slot = h('span', { class: 'repeat-slot' });
      var dotsSlot = h('div', { class: 'dots-slot' });
      var prev, next, spec;

      function curItem() { return items[idx]; }

      function setRepeat() {
        var had = slot.contains(document.activeElement);
        slot.innerHTML = '';
        var b = UI.speaker(spec, { cls: 'big', aria: T.t('listen') });
        slot.appendChild(b);
        if (had || (T.nav.usingKeys && !document.activeElement.className)) b.focus();
        return b;
      }

      function say() { T.content.speak(sec.id, curItem(), primary); }

      function build() {
        var it = curItem();
        spec = T.content.spec(sec.id, it, primary);
        stage.innerHTML = '';
        var art = h('button', { type: 'button', class: 'card-art pop', 'aria-label': it[primary] });
        if (it.hex) art.appendChild(h('span', { class: 'swatch', style: 'background:' + it.hex }));
        art.appendChild(T.art.node(it.art, 'card-svg'));
        art.addEventListener('click', function () { T.sfx.tap(); art.classList.remove('bounce'); void art.offsetWidth; art.classList.add('bounce'); say(); });

        var info = h('div', { class: 'card-info' });
        if (it.letter) info.appendChild(h('div', { class: 'big-letter', lang: primary, dir: primary === 'ar' ? 'rtl' : 'ltr', text: it.small ? it.letter + ' ' + it.small : it.letter }));
        info.appendChild(h('div', { class: 'word-main', lang: primary, dir: primary === 'ar' ? 'rtl' : 'ltr', text: it[primary] }));
        if (it.roman) info.appendChild(h('div', { class: 'chip', dir: 'ltr', text: '“' + it.roman + '”' }));
        if (it.guide) info.appendChild(h('div', { class: 'guide', text: T.L(it.guide) }));
        var sub = h('div', { class: 'word-sub-row' }, [h('span', { class: 'word-sub', lang: secondary, dir: secondary === 'ar' ? 'rtl' : 'ltr', text: it[secondary] })]);
        if (!sec.only) sub.appendChild(UI.speaker(T.content.spec(sec.id, it, secondary), { cls: 'small' }));
        info.appendChild(sub);
        stage.appendChild(art);
        stage.appendChild(info);

        dotsSlot.innerHTML = '';
        dotsSlot.appendChild(items.length <= 12 ? UI.dots(items.length, idx) : h('div', { class: 'counter', dir: 'ltr', text: (idx + 1) + ' / ' + items.length }));
        prev.disabled = idx === 0;
        next.innerHTML = idx === items.length - 1 ? UI.icons.check : UI.icons.next;
        setRepeat();

        if (T.progress.seen(sec.id, it.id)) UI.award(1);
        ctl.later(say, 250);
      }

      function go(i) { idx = T.clamp(i, 0, items.length - 1); build(); }
      function finish() {
        UI.celebrate({ big: true, text: T.t('roundsDone') });
        UI.award(2);
        ctl.later(function () { T.router.back(); }, 2000);
      }

      prev = UI.btn({ cls: 'round big', icon: UI.icons.back, aria: T.t('prev'), onclick: function () { go(idx - 1); } });
      next = UI.btn({ cls: 'round big', icon: UI.icons.next, aria: T.t('next'), onclick: function () { if (idx < items.length - 1) go(idx + 1); else finish(); } });
      controls.appendChild(prev); controls.appendChild(slot); controls.appendChild(next);
      scr.appendChild(stage); scr.appendChild(controls); scr.appendChild(dotsSlot);
      UI.swipe(stage, function () { if (idx < items.length - 1) go(idx + 1); }, function () { go(idx - 1); });
      build();
      return scr;
    }
  };
})();
