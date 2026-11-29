(function (root, factory) { if (typeof module === 'object' && module.exports) { module.exports = factory(); } else { root.KZLunar = factory(); } })(typeof self !== 'undefined' ? self : this, function () {
  var SYN = 29.530588853;
  var EPOCH = Date.UTC(2000, 0, 6, 18, 14, 0);
  function ageDays(date) { var d = ((date || new Date()).getTime() - EPOCH) / 86400000; var a = d % SYN; if (a < 0) { a += SYN; } return a; }
  function now(date) {
    var dt = date || new Date(); var a = ageDays(dt);
    var day = Math.floor(a) + 1; if (day > 30) { day = 30; }
    var illum = (1 - Math.cos(2 * Math.PI * a / SYN)) / 2;
    var phase = a < 1 ? 'Новолуние' : (a < SYN / 2 - 1 ? 'Растущая Луна' : (a < SYN / 2 + 1 ? 'Полнолуние' : (a < SYN - 1 ? 'Убывающая Луна' : 'Новолуние')));
    var d = (dt.getTime() - Date.UTC(2000, 0, 1, 12, 0, 0)) / 86400000;
    var lon = (218.316 + 13.176396 * d) % 360; if (lon < 0) { lon += 360; }
    var signs = ['Овен', 'Телец', 'Близнецы', 'Рак', 'Лев', 'Дева', 'Весы', 'Скорпион', 'Стрелец', 'Козерог', 'Водолей', 'Рыбы'];
    var dd = Math.floor(a); var hh = Math.floor((a - dd) * 24); var mm = Math.floor(((a - dd) * 24 - hh) * 60);
    return { day: day, age: a, ageText: dd + 'д ' + hh + 'ч ' + mm + 'м', illum: illum, illumText: (illum * 100).toFixed(2).replace('.', ',') + ' %', phase: phase, sign: signs[Math.floor(lon / 30)], longitude: lon };
  }
  return { now: now, ageDays: ageDays, SYN: SYN };
});