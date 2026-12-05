/* Learning games: Find the Color / Shape / Animal, Let's Count, Match Pairs.
 * Wrong answers are gentle (a wobble and an encouraging "try again"), never punishing. */
(function () {
  var T = window.TALIA, h = T.h, UI = T.ui;
  var ROUNDS = 5;

  function section(id) { return T.content.get(id); }

  function endScreen(scr, ctl, gameId, good, total) {
    T.progress.game(gameId, good, total);
    var body = scr.querySelector('.play-body');
    body.innerHTML = '';
    var stars = h('div', { class: 'result-stars' });
    for (var i = 0; i < total; i++) stars.appendChild(h('span', { class: 'rs', html: UI.icons.star, style: 'animation-delay:' + (i * 0.15) + 's' }));
    body.appendChild(h('div', { class: 'result' }, [
      T.art.node('talia_cheer', 'result-art'),
      h('div', { class: 'result-title', text: T.t('roundsDone') }),
      stars,
      h('div', { class: 'result-btns' }, [
        UI.btn({ cls: 'pill', icon: UI.icons.redo, label: T.t('playAgain'), auto: true, onclick: function () { T.router.go('play', { game: gameId }, { replace: true }); } }),
        UI.btn({ cls: 'pill alt', icon: UI.icons.home, label: T.t('back'), onclick: function () { T.router.back(); } })
      ])
    ]));
    UI.celebrate({ big: true, silent: false });
    UI.award(2);
    if (T.nav.usingKeys) T.nav.focusFirst();
  }

  /* ---- "choose the right one of three" engine ---- */
  function chooseGame(scr, ctl, cfg) {
    var round = 0, firstTry = 0, mistakes = 0, locked = false, used = [], target = null;
    var body = h('div', { class: 'play-body' });
    var promptBox = h('div', { class: 'prompt' });
    var optBox = h('div', { class: 'options' });
    var dots = h('div', { class: 'dots-slot' });
    body.appendChild(promptBox); body.appendChild(optBox);
    scr.appendChild(body); scr.appendChild(dots);

    function sayTarget() { cfg.say(target); }

    function next() {
      if (round >= ROUNDS) { endScreen(scr, ctl, cfg.id, firstTry, ROUNDS); dots.innerHTML = ''; return; }
      locked = false; mistakes = 0;
      var fresh = cfg.pool.filter(function (x) { return used.indexOf(x) < 0; });
      if (!fresh.length) { used = []; fresh = cfg.pool; }
      target = T.pick(fresh); used.push(target);
      var others = T.shuffle(cfg.pool.filter(function (x) { return x !== target; })).slice(0, 2);
      var opts = T.shuffle([target].concat(others));
      promptBox.innerHTML = ''; promptBox.appendChild(cfg.prompt(target, sayTarget));
      optBox.innerHTML = '';
      opts.forEach(function (o, i) {
        var b = cfg.option(o);
        b.classList.add('opt');
        b.setAttribute('data-opt', o === target ? 'right' : 'other');
        b.addEventListener('click', function () { answer(o, b); });
        if (i === 0) b.setAttribute('data-autofocus', '1');
        optBox.appendChild(b);
      });
      dots.innerHTML = ''; dots.appendChild(UI.dots(ROUNDS, round));
      if (T.nav.usingKeys) T.nav.focusFirst();
      ctl.later(sayTarget, 350);
    }

    function answer(o, b) {
      if (locked) return;
      if (o === target) {
        locked = true;
        if (mistakes === 0) firstTry++;
        b.classList.add('right');
        UI.award(1);
        if (cfg.onCorrect) { UI.celebrate({ silent: true }); cfg.onCorrect(target); }
        else UI.celebrate();
        round++;
        ctl.later(next, 2000);
      } else {
        mistakes++;
        T.sfx.oops();
        b.classList.remove('wrong'); void b.offsetWidth; b.classList.add('wrong');
        T.voice.play({ key: T.lang + '/retry', text: T.t('retry'), lang: T.lang });
        if (mistakes >= 2) { var r = optBox.querySelector('[data-opt="right"]'); if (r) r.classList.add('hint'); }
      }
    }
    next();
  }

  function promptWord(item, secId, say) {
    return h('div', { class: 'prompt-in' }, [
      T.art.node('talia_wave', 'prompt-talia'),
      h('div', { class: 'bubble' }, [
        h('span', { class: 'bubble-word', lang: T.lang, text: item[T.lang] }),
        UI.speaker(T.content.spec(secId, item, T.lang), { cls: 'small', onplay: null })
      ])
    ]);
  }

  var GAMES = {
    color: function (scr, ctl) {
      var sec = section('colors');
      chooseGame(scr, ctl, {
        id: 'color', pool: sec.items,
        say: function (it) { T.content.speak('colors', it, T.lang); },
        prompt: function (it, say) { return promptWord(it, 'colors', say); },
        option: function (it) { return h('button', { type: 'button', class: 'optbtn', 'aria-label': it.en }, [h('span', { class: 'opt-swatch', style: 'background:' + it.hex })]); }
      });
    },
    shape: function (scr, ctl) {
      var g = section('games');
      chooseGame(scr, ctl, {
        id: 'shape', pool: g.shapes,
        say: function (it) { T.content.speak('games', it, T.lang); },
        prompt: function (it, say) { return promptWord(it, 'games', say); },
        option: function (it) { var b = h('button', { type: 'button', class: 'optbtn', 'aria-label': it.en }); b.appendChild(T.art.node(it.art, 'opt-art', { c: it.c })); return b; }
      });
    },
    animal: function (scr, ctl) {
      var sec = section('animals');
      chooseGame(scr, ctl, {
        id: 'animal', pool: sec.items,
        say: function (it) { T.content.speak('animals', it, T.lang); },
        prompt: function (it, say) { return promptWord(it, 'animals', say); },
        option: function (it) { var b = h('button', { type: 'button', class: 'optbtn', 'aria-label': it.en }); b.appendChild(T.art.node(it.art, 'opt-art')); return b; }
      });
    },
    count: function (scr, ctl) {
      var g = section('games');
      chooseGame(scr, ctl, {
        id: 'count', pool: g.numbers,
        say: function () { T.voice.play({ key: T.lang + '/q_count', text: T.t('q_count'), lang: T.lang }); },
        onCorrect: function (it) { T.content.speak('games', it, T.lang); },
        prompt: function (it, say) {
          var pic = h('div', { class: 'count-pic', html: T.art.multi('butterfly', it.n) });
          pic.firstChild.style.width = (it.n * 6.5) + 'rem';
          return h('div', { class: 'prompt-in count' }, [
            pic,
            h('div', { class: 'bubble' }, [h('span', { class: 'bubble-word', text: T.t('q_count') }), UI.speaker({ key: T.lang + '/q_count', text: T.t('q_count'), lang: T.lang }, { cls: 'small' })])
          ]);
        },
        option: function (it) { return h('button', { type: 'button', class: 'optbtn num', 'aria-label': it.en }, [h('span', { class: 'numeral', dir: 'ltr', text: String(it.n) })]); }
      });
    },
    memory: function (scr, ctl) {
      var pairs = T.shuffle(section('animals').items).slice(0, 3);
      var cards = T.shuffle(pairs.concat(pairs));
      var body = h('div', { class: 'play-body' });
      var grid = h('div', { class: 'memory-grid' });
      var first = null, busy = false, matched = 0, tries = 0;
      cards.forEach(function (it, i) {
        var c = h('button', { type: 'button', class: 'mcard', 'aria-label': '?' }, [
          h('span', { class: 'mface back', html: UI.icons.star }),
          h('span', { class: 'mface front' }, [T.art.node(it.art, 'mc-art')])
        ]);
        c.addEventListener('click', function () {
          if (busy || c.classList.contains('flipped') || c.classList.contains('done')) return;
          T.sfx.flip(); c.classList.add('flipped');
          T.content.speak('animals', it, T.lang);
          if (!first) { first = { it: it, el: c }; return; }
          tries++;
          var a = first; first = null;
          if (a.it === it) {
            busy = true;
            ctl.later(function () {
              a.el.classList.add('done'); c.classList.add('done');
              UI.celebrate({ silent: true }); UI.award(1);
              matched++; busy = false;
              if (matched === pairs.length) ctl.later(function () { endScreen(scr, ctl, 'memory', Math.max(0, pairs.length - (tries - pairs.length)), pairs.length); }, 900);
            }, 700);
          } else {
            busy = true;
            ctl.later(function () { a.el.classList.remove('flipped'); c.classList.remove('flipped'); busy = false; }, 1100);
          }
        });
        if (i === 0) c.setAttribute('data-autofocus', '1');
        grid.appendChild(c);
      });
      body.appendChild(grid);
      scr.appendChild(body);
    }
  };

  T.screens.play = {
    render: function (p, ctl) {
      var g = section('games').games.filter(function (x) { return x.id === p.game; })[0];
      var scr = UI.screen(g.theme, 'play-scr');
      scr.appendChild(UI.topbar(T.t(g.titleKey), { art: g.art.indexOf('sh_') === 0 ? 'puzzle' : g.art }));
      GAMES[p.game](scr, ctl);
      return scr;
    }
  };
})();
