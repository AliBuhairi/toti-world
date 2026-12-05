/* Language (Arabic RTL / English LTR). */
(function () {
  var T = window.TALIA;
  T.lang = T.settings.get('lang') === 'en' ? 'en' : 'ar';

  T.t = function (key) {
    var s = T.strings[key];
    if (!s) return key;
    return s[T.lang] || s.en;
  };
  T.L = function (obj) { return obj ? (obj[T.lang] || obj.en || '') : ''; };
  T.otherLang = function () { return T.lang === 'ar' ? 'en' : 'ar'; };
  T.isRtl = function () { return T.lang === 'ar'; };

  T.applyLang = function () {
    var d = document.documentElement;
    d.lang = T.lang;
    d.dir = T.lang === 'ar' ? 'rtl' : 'ltr';
    document.body.className = document.body.className.replace(/\blang-\w+\b/g, '') + ' lang-' + T.lang;
    document.title = 'TOTI WORLD – عالم توتي';
  };

  T.setLang = function (l) {
    T.lang = l === 'en' ? 'en' : 'ar';
    T.settings.set('lang', T.lang);
    T.applyLang();
  };
})();
