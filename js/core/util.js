/* TALIA WORLD – core utilities. Plain ES6 (no async/await, no optional chaining) so old webOS Chromium can run it. */
(function () {
  var T = window.TALIA = window.TALIA || {};
  T.version = '0.3.0';

  /** Tiny element builder: h('button', {class:'x', onclick:fn}, [children]) */
  T.h = function (tag, attrs, kids) {
    var el = document.createElement(tag);
    if (attrs) {
      for (var k in attrs) {
        if (!Object.prototype.hasOwnProperty.call(attrs, k)) continue;
        var v = attrs[k];
        if (v === null || v === undefined || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k.indexOf('on') === 0 && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    return T.append(el, kids);
  };

  T.append = function (el, kids) {
    if (kids === null || kids === undefined) return el;
    if (!Array.isArray(kids)) kids = [kids];
    kids.forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      if (Array.isArray(c)) { T.append(el, c); return; }
      el.appendChild(typeof c === 'object' ? c : document.createTextNode(String(c)));
    });
    return el;
  };

  T.shuffle = function (arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  T.pick = function (arr) { return arr[Math.floor(Math.random() * arr.length)]; };

  T.clamp = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };

  /** Local calendar day as YYYY-MM-DD */
  T.today = function (offsetDays) {
    var d = new Date();
    if (offsetDays) d.setDate(d.getDate() + offsetDays);
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  };

  /** Small non-cryptographic hash (parent-gate level only, see README). */
  T.hash = function (str) {
    var h = 5381;
    for (var i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) | 0;
    return String(h >>> 0);
  };

  /** Western digits for numerals everywhere (children learn 1,2,3). */
  T.num = function (n) { return String(n); };
})();
