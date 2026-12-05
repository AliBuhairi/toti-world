/* Short animated stories: one scene and one sentence per page, narrated on request (and once when a page opens). */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;

  function sceneSvg(scene) {
    var s = '<svg class="scene" viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<rect width="200" height="120" fill="#d8f0ff"/><ellipse cx="40" cy="132" rx="110" ry="46" fill="#b9ecc6"/><ellipse cx="170" cy="136" rx="100" ry="48" fill="#a2e2b6"/>' +
      '<circle cx="30" cy="20" r="3" fill="#fff" opacity=".7"/><circle cx="90" cy="14" r="2" fill="#fff" opacity=".7"/>';
    scene.forEach(function (el, i) {
      var vb = T.art.vb(el.a).split(' '), vw = +vb[2], vh = +vb[3];
      var w = el.w, hh = w * vh / vw;
      var ox = el.x + w / 2, oy = el.an === 'spin' ? el.y + hh / 2 : el.y + hh;
      s += '<g class="an-' + (el.an || 'none') + '" style="transform-origin:' + ox + 'px ' + oy + 'px;animation-delay:-' + ((i * 0.7) % 3).toFixed(1) + 's">' +
        '<svg x="' + el.x + '" y="' + el.y + '" width="' + w + '" height="' + hh + '" viewBox="' + T.art.vb(el.a) + '">' + T.art.inner(el.a) + '</svg></g>';
    });
    return s + '</svg>';
  }

  /* A page with a family photo: soft frame, floating hearts/butterflies around it. */
  function photoBox(pg) {
    var box = h('div', { class: 'photo-frame' }, [
      h('img', { src: (window.TALIA_PHOTOS && window.TALIA_PHOTOS[pg.photo]) || pg.photo, alt: '', draggable: 'false' }),
      h('span', { class: 'pf-deco d1', html: T.art.svg('heart') }),
      h('span', { class: 'pf-deco d2', html: T.art.svg('butterfly') }),
      h('span', { class: 'pf-deco d3', html: T.art.svg('flower') }),
      h('span', { class: 'pf-deco d4', html: T.art.svg('heart') })
    ]);
    return box;
  }

  T.screens.story = {
    leave: function () { T.voice.stop(); },
    render: function (p, ctl) {
      var sec = T.content.get('stories');
      var st = sec.stories.filter(function (x) { return x.id === p.story; })[0];
      var idx = p.page || 0, n = st.pages.length;
      var scr = UI.screen('lav', 'story-scr');
      scr.appendChild(UI.topbar(T.L(st.title), { art: st.art }));
      var sceneBox = h('div', { class: 'scene-box' });
      var textBox = h('div', { class: 'story-text' });
      var controls = h('div', { class: 'card-controls' });
      var slot = h('span', { class: 'repeat-slot' });
      var dotsSlot = h('div', { class: 'dots-slot' });
      var prev, next, spec, playBtn, timer = null;
      var auto = T.settings.get('autoplay') !== false;   // parent can switch this off

      function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } }
      function setPlayIcon() {
        playBtn.innerHTML = auto ? UI.icons.pause : UI.icons.play;
        playBtn.setAttribute('aria-label', T.t(auto ? 'pause' : 'play'));
      }
      /* Read the page aloud, then (in auto mode) turn the page by itself after a short pause. */
      function say() {
        clearTimer();
        var started = Date.now();
        T.voice.play(spec, function () {
          if (!auto) return;
          var wait = Math.max(1400, 4200 - (Date.now() - started));   // never flip faster than a toddler can look
          timer = ctl.later(function () { if (auto) advance(); }, wait);
        });
      }
      function advance() { if (idx < n - 1) { idx++; build(); } else finish(); }
      function build() {
        var pg = st.pages[idx];
        spec = { key: T.lang + '/story_' + st.id + '_p' + (idx + 1), text: pg[T.lang], lang: T.lang };
        sceneBox.innerHTML = '';
        if (pg.photo) sceneBox.appendChild(photoBox(pg)); else sceneBox.innerHTML = sceneSvg(pg.scene);
        sceneBox.classList.remove('pop'); void sceneBox.offsetWidth; sceneBox.classList.add('pop');
        textBox.textContent = pg[T.lang];
        textBox.setAttribute('lang', T.lang);
        dotsSlot.innerHTML = ''; dotsSlot.appendChild(UI.dots(n, idx));
        prev.disabled = idx === 0;
        next.innerHTML = idx === n - 1 ? UI.icons.check : UI.icons.next;
        var had = slot.contains(document.activeElement);
        slot.innerHTML = '';
        var b = UI.speaker(spec, { cls: 'big', aria: T.t('readToMe') });
        slot.appendChild(b);
        if (had) b.focus();
        ctl.later(say, 350);
      }
      function finish() {
        clearTimer(); auto = false;
        T.progress.seen('stories', st.id);
        T.progress.log('story', 'stories', st.id);
        UI.celebrate({ big: true, text: T.t('theEnd') });
        UI.award(3);
        ctl.later(function () { T.router.back(); }, 2200);
      }
      prev = UI.btn({ cls: 'round big', icon: UI.icons.back, aria: T.t('prev'), onclick: function () { idx--; build(); } });
      next = UI.btn({ cls: 'round big', icon: UI.icons.next, aria: T.t('next'), onclick: advance });
      playBtn = UI.btn({ cls: 'round big', icon: UI.icons.pause, aria: T.t('pause'), onclick: function () {
        auto = !auto; setPlayIcon(); if (auto) say(); else clearTimer();
      } });
      setPlayIcon();
      controls.appendChild(prev); controls.appendChild(slot); controls.appendChild(playBtn); controls.appendChild(next);
      scr.appendChild(sceneBox); scr.appendChild(textBox); scr.appendChild(controls); scr.appendChild(dotsSlot);
      UI.swipe(sceneBox, function () { if (idx < n - 1) { idx++; build(); } }, function () { if (idx > 0) { idx--; build(); } });
      build();
      return scr;
    }
  };
})();
