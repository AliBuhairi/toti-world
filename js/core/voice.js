/* Spoken words.
 * Priority 1: human recordings listed in audio/manifest.js (window.TALIA_AUDIO)
 * Priority 2: the device's text-to-speech voice (clearly reported as "synthetic" in the parent area)
 * Priority 3: silence. Nothing is ever faked.
 * Also: small generated sound effects (WebAudio tones) that need no files.
 */
(function () {
  var T = window.TALIA;
  var manifest = window.TALIA_AUDIO || {};
  var ttsOK = ('speechSynthesis' in window) && (typeof window.SpeechSynthesisUtterance !== 'undefined');
  var voices = [];
  var token = 0;
  var curAudio = null;
  /* webOS TV gives an app ONE media element: a second <audio> that starts loading
     silently pauses the one that is playing. So this app owns exactly one element
     for its whole life and only ever changes its src. */
  var player = null;
  function getPlayer() {
    if (!player) { try { player = new window.Audio(); player.preload = 'auto'; } catch (e) { player = null; } }
    return player;
  }

  function loadVoices() { if (ttsOK) { try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; } } }
  loadVoices();
  if (ttsOK) {
    if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    else window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function pickVoice(lang) {
    var best = null, bestScore = -1;
    voices.forEach(function (v) {
      var l = (v.lang || '').toLowerCase().replace('_', '-');
      if (l.indexOf(lang) !== 0) return;
      var score = 1;
      if (lang === 'ar' && l === 'ar-eg') score += 4;           // Egyptian Arabic voice first (a parent asked for an Egyptian girl's voice)
      else if (lang === 'ar' && l === 'ar-sa') score += 2;      // otherwise the closest to Modern Standard Arabic
      if (/female|woman|girl|laila|salma|hoda|zira|amira|google/i.test(v.name || '')) score += 1;
      if (lang === 'en' && (l === 'en-us' || l === 'en-gb')) score += 2;
      if (v.localService) score += 1;
      if (score > bestScore) { best = v; bestScore = score; }
    });
    return best;
  }

  function hasVoice(lang) { return ttsOK && !!pickVoice(lang); }

  function stopAll() {
    token++;
    if (curAudio) { try { curAudio.pause(); } catch (e) {} curAudio = null; }
    if (ttsOK) { try { window.speechSynthesis.cancel(); } catch (e) {} }
  }

  function speakTTS(text, lang, tk, done) {
    if (!ttsOK) { setTimeout(function () { if (tk === token && done) done(); }, 700); return 'none'; }
    var finished = false;
    function fin() { if (finished) return; finished = true; if (tk === token && done) done(); }
    try {
      var u = new window.SpeechSynthesisUtterance(text);
      var v = pickVoice(lang);
      u.lang = v ? v.lang : (lang === 'ar' ? 'ar-EG' : 'en-US');
      if (v) u.voice = v;
      u.rate = 0.85; u.pitch = 1.85; u.volume = 1;      // slow and high = a gentle, child-like placeholder (NOT a real child's voice)
      u.onend = fin; u.onerror = fin;
      window.speechSynthesis.speak(u);
      setTimeout(fin, 9000);
    } catch (e) { fin(); }
    return 'tts';
  }

  T.voice = {
    /** True when this clip would produce real sound (recording or device voice). */
    available: function (spec) {
      if (!T.settings.get('voice')) return true;     // muted by parent: don't show "no sound" marks
      if (spec && spec.key && manifest[spec.key]) return true;
      return hasVoice(spec && spec.lang === 'ar' ? 'ar' : 'en') || (ttsOK && voices.length === 0);
    },

    /** spec = {key, text, lang}. Returns 'recorded' | 'tts' | 'none' | 'muted'. */
    play: function (spec, done) {
      stopAll();
      var tk = token;
      if (!T.settings.get('voice')) { if (done) setTimeout(function () { if (tk === token) done(); }, 400); return 'muted'; }
      var file = spec.key && manifest[spec.key];
      if (file) {
        try {
          var a = getPlayer();
          if (!a) throw new Error('no audio element');
          a.onended = null; a.onerror = null;
          try { a.pause(); } catch (e0) {}
          a.src = file;
          curAudio = a;
          var failed = false;
          var fallback = function () {
            if (failed) return; failed = true;
            if (tk === token) speakTTS(spec.text, spec.lang, tk, done);
          };
          a.onended = function () { if (tk === token && done) done(); };
          a.onerror = fallback;
          var p = a.play();
          if (p && p.catch) p.catch(fallback);
          return 'recorded';
        } catch (e) { /* fall through to TTS */ }
      }
      return speakTTS(spec.text, spec.lang, tk, done);
    },

    /** Play several specs one after another. */
    chain: function (specs, done) {
      var i = 0, self = this;
      (function step() {
        if (i >= specs.length) { if (done) done(); return; }
        var tk = token + 1;       // play() will bump token by one
        self.play(specs[i++], function () { step(); });
      })();
    },

    stop: stopAll,

    status: function () {
      var clips = T.content ? T.content.clips() : [];
      var rec = 0;
      clips.forEach(function (c) { if (manifest[c.key]) rec++; });
      return {
        recorded: rec, total: clips.length,
        tts: ttsOK, ar: hasVoice('ar'), en: hasVoice('en'), voices: voices.length,
        egy: voices.some(function (v) { return (v.lang || '').toLowerCase().replace('_', '-') === 'ar-eg'; })
      };
    }
  };

  /* ---------- generated sound effects (not speech, not pretending to be recordings) ---------- */
  var ctx = null;
  function ac() {
    if (!ctx) { try { var C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); } catch (e) {} }
    if (ctx && ctx.state === 'suspended' && ctx.resume) { try { ctx.resume(); } catch (e) {} }
    return ctx;
  }
  function tone(f, start, dur, type, vol) {
    var c = ac(); if (!c) return;
    try {
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || 'sine'; o.frequency.value = f;
      var t0 = c.currentTime + start;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(c.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) {}
  }
  function on() { return T.settings.get('sfx'); }
  T.sfx = {
    tap: function () { if (on()) tone(660, 0, 0.09, 'sine', 0.08); },
    good: function () { if (on()) { tone(523, 0, 0.14); tone(659, 0.1, 0.14); tone(784, 0.2, 0.22); } },
    win: function () { if (on()) { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, i * 0.12, 0.25, 'triangle', 0.12); }); } },
    oops: function () { if (on()) { tone(330, 0, 0.16, 'sine', 0.07); tone(262, 0.12, 0.2, 'sine', 0.07); } },
    flip: function () { if (on()) tone(880, 0, 0.06, 'triangle', 0.07); }
  };
})();
