/* Section menus: letter grids, word groups, the interactive garden, and the games list. Also T.openSection(). */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;

  T.openSection = function (sec) {
    switch (sec.kind) {
      case 'cards': T.router.go('cards', { sec: sec.id, index: 0 }); break;
      case 'letters': T.router.go('grid', { sec: sec.id }); break;
      case 'groups': T.router.go('groups', { sec: sec.id }); break;
      case 'garden': T.router.go('garden', { sec: sec.id }); break;
      case 'stories': T.router.go('stories', { sec: sec.id }); break;
      case 'games': T.router.go('games', { sec: sec.id }); break;
    }
  };

  /* ---------- letters grid ---------- */
  T.screens.grid = {
    render: function (p) {
      var sec = T.content.get(p.sec), scr = UI.screen(sec.theme, 'grid-scr');
      scr.appendChild(UI.topbar(T.L(sec.title)));
      var g = h('div', { class: 'letter-grid', dir: sec.only === 'ar' ? 'rtl' : 'ltr' });
      sec.items.forEach(function (it, i) {
        var seen = T.progress.data.seen[sec.id + ':' + it.id];
        var b = h('button', { type: 'button', class: 'lbtn' + (seen ? ' seen' : ''), lang: sec.only, 'aria-label': it.letter }, [
          h('span', { class: 'lbtn-letter', text: it.small ? it.letter + it.small : it.letter }),
          T.art.node(it.art, 'lbtn-art')
        ]);
        b.addEventListener('click', function () { T.sfx.tap(); T.router.go('cards', { sec: sec.id, index: i }); });
        if (i === 0) b.setAttribute('data-autofocus', '1');
        g.appendChild(b);
      });
      scr.appendChild(h('div', { class: 'scroll' }, g));
      return scr;
    }
  };

  /* ---------- word groups ---------- */
  T.screens.groups = {
    render: function (p) {
      var sec = T.content.get(p.sec), scr = UI.screen(sec.theme, 'menu-scr');
      scr.appendChild(UI.topbar(T.L(sec.title), { art: sec.tileArt }));
      var wrap = h('div', { class: 'tiles' });
      var themes = ['pink', 'sky', 'mint', 'lav', 'cream'];
      sec.groups.forEach(function (g, i) {
        wrap.appendChild(UI.tile({ theme: themes[i % themes.length], art: g.art, label: T.L(g.title), auto: i === 0, onclick: function () { T.router.go('cards', { sec: sec.id, group: g.id, index: 0 }); } }));
      });
      scr.appendChild(h('div', { class: 'scroll center' }, wrap));
      return scr;
    }
  };

  /* ---------- games list ---------- */
  T.screens.games = {
    render: function (p) {
      var sec = T.content.get(p.sec), scr = UI.screen(sec.theme, 'menu-scr');
      scr.appendChild(UI.topbar(T.L(sec.title), { art: sec.tileArt }));
      var wrap = h('div', { class: 'tiles' });
      sec.games.forEach(function (g, i) {
        wrap.appendChild(UI.tile({ theme: g.theme, art: g.art, artColor: g.art.indexOf('sh_') === 0 ? '#ffb347' : undefined, label: T.t(g.titleKey), auto: i === 0, onclick: function () { T.router.go('play', { game: g.id }); } }));
      });
      scr.appendChild(h('div', { class: 'scroll center' }, wrap));
      return scr;
    }
  };

  /* ---------- stories list ---------- */
  T.screens.stories = {
    render: function (p) {
      var sec = T.content.get(p.sec), scr = UI.screen(sec.theme, 'menu-scr');
      scr.appendChild(UI.topbar(T.L(sec.title), { art: sec.tileArt }));
      var wrap = h('div', { class: 'tiles' });
      var themes = ['pink', 'mint', 'sky'];
      sec.stories.forEach(function (st, i) {
        wrap.appendChild(UI.tile({ theme: themes[i % 3], art: st.art, label: T.L(st.title), auto: i === 0, onclick: function () { T.router.go('story', { story: st.id, page: 0 }); } }));
      });
      scr.appendChild(h('div', { class: 'scroll center' }, wrap));
      return scr;
    }
  };

  /* ---------- interactive garden ---------- */
  T.screens.garden = {
    render: function (p, ctl) {
      var sec = T.content.get(p.sec), scr = UI.screen('mint', 'garden-scr');
      var cardsBtn = UI.btn({ cls: 'round', icon: T.art.svg('book'), aria: T.L(sec.title), onclick: function () { T.router.go('cards', { sec: sec.id, index: 0 }); } });
      cardsBtn.classList.add('garden-cards');
      scr.appendChild(UI.topbar(T.L(sec.title), { art: 'flower', right: cardsBtn }));

      var sky = h('div', { class: 'garden-sky' });
      var hill = h('div', { class: 'hill' });
      var row = h('div', { class: 'plants' });
      var released = 0, live = 0;
      var byId = {};
      sec.items.forEach(function (it) { byId[it.id] = it; });

      function spawnButterfly(fromEl) {
        if (live >= 7) return;
        live++;
        var r = fromEl.getBoundingClientRect(), s = sky.getBoundingClientRect();
        var b = T.art.node('butterfly', 'fly');
        b.style.left = (r.left - s.left + r.width / 2 - 25) + 'px';
        b.style.top = (r.top - s.top) + 'px';
        b.style.animationDuration = (4 + Math.random() * 2).toFixed(1) + 's';
        b.style.setProperty('--dx', Math.round((Math.random() - 0.5) * 50) + 'vw');
        sky.appendChild(b);
        ctl.later(function () { if (b.parentNode) b.parentNode.removeChild(b); live--; }, 6200);
      }

      sec.plants.forEach(function (pl, i) {
        var b = h('button', { type: 'button', class: 'plant', 'aria-label': pl.id });
        b.appendChild(T.art.node(pl.art, 'plant-art', { c: pl.c }));
        b.addEventListener('click', function () {
          T.sfx.good();
          b.classList.remove('bloom'); void b.offsetWidth; b.classList.add('bloom');
          spawnButterfly(b);
          released++;
          var it = byId[pl.id] || (pl.id === 'rose' ? { id: 'rose', ar: 'وَرْدَة', en: 'Rose', art: 'rose' } : null);
          if (it) { T.content.speak(sec.id, it, T.lang); if (T.progress.seen(sec.id, it.id)) UI.award(1); }
          if (released % 5 === 0) { UI.celebrate({ big: true, silent: true }); UI.award(1); }
        });
        if (i === 0) b.setAttribute('data-autofocus', '1');
        row.appendChild(b);
      });
      sky.appendChild(T.art.node('sun', 'garden-sun'));
      sky.appendChild(T.art.node('talia_wave', 'garden-talia'));
      sky.appendChild(T.art.node('mimi', 'garden-mimi'));
      scr.appendChild(sky);
      scr.appendChild(hill);
      scr.appendChild(row);
      return scr;
    }
  };

  /* ---------- sticker book ---------- */
  T.screens.stickers = {
    render: function () {
      var scr = UI.screen('lav', 'menu-scr'), got = T.progress.stickersUnlocked();
      scr.appendChild(UI.topbar(T.t('myStickers'), { art: 'star', noStars: true }));
      var info = h('div', { class: 'sticker-info' }, [h('span', { class: 'si-star', html: UI.icons.star }), h('b', { dir: 'ltr', text: String(T.progress.stars()) })]);
      var grid = h('div', { class: 'sticker-grid' });
      T.progress.STICKERS.forEach(function (name, i) {
        var on = i < got;
        var c = h('div', { class: 'sticker' + (on ? ' on' : ''), tabindex: '0', 'aria-label': name }, [T.art.node(name, 'st-art')]);
        if (!on) c.appendChild(h('span', { class: 'st-need', dir: 'ltr', text: String((i + 1) * T.progress.STARS_PER_STICKER) }));
        if (i === 0) c.setAttribute('data-autofocus', '1');
        grid.appendChild(c);
      });
      scr.appendChild(h('div', { class: 'scroll center' }, [info, grid]));
      return scr;
    }
  };
})();
