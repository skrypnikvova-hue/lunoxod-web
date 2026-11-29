(function () {
  if (window.__kzUnify) { return; } window.__kzUnify = true;
  var inFrame = window.self !== window.top;
  var KEY = 'kz.lunar.v2';
  function readState() { try { return JSON.parse(localStorage.getItem(KEY)) || { mode: 'auto' }; } catch (e) { return { mode: 'auto' }; } }
  function writeState(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  var calc = window.KZLunar.now();
  var state = readState();
  function effDay() { return (state.mode === 'manual' && state.day) ? state.day : calc.day; }
  function broadcast() { var msg = { type: 'kz-day', day: effDay(), mode: state.mode }; try { if (inFrame) { parent.postMessage(msg, '*'); } else { var fs = document.querySelectorAll('iframe'); for (var i = 0; i < fs.length; i++) { fs[i].contentWindow.postMessage(msg, '*'); } } } catch (e) {} }
  function isDayRange(r) { var box = r.closest('label, .row, .ctl, div'); var t = box ? box.textContent : ''; return /Лунный день/i.test(t) && !/Солнце|Earthshine|Свечение|Масштаб|Вращение|Размер|Атмосфера|Облака|Млечный|Наклон|Звёзды/i.test(t); }
  function apply() {
    var day = effDay();
    var ranges = document.querySelectorAll('input[type=range]');
    for (var i = 0; i < ranges.length; i++) { var r = ranges[i]; if (isDayRange(r) && String(r.value) !== String(day)) { r.value = day; r.dispatchEvent(new Event('input', { bubbles: true })); r.dispatchEvent(new Event('change', { bubbles: true })); } }
    var sels = document.querySelectorAll('select');
    for (var s = 0; s < sels.length; s++) {
      var sel = sels[s]; var opts = sel.options;
      if (opts.length >= 29) { var found = false; for (var o = 0; o < opts.length; o++) { if (parseInt(opts[o].textContent, 10) === day) { sel.selectedIndex = o; found = true; break; } } if (!found && opts.length >= day) { sel.selectedIndex = day - 1; } sel.dispatchEvent(new Event('change', { bubbles: true })); }
      else { for (var o2 = 0; o2 < opts.length; o2++) { var t2 = opts[o2].textContent; if (t2.indexOf(calc.phase) === 0 || t2.indexOf('Луна в ' + calc.sign) === 0) { sel.selectedIndex = o2; sel.dispatchEvent(new Event('change', { bubbles: true })); break; } } }
    }
    var chip = document.getElementById('kz-chip');
    if (chip) { chip.textContent = 'лунный день ' + day + ' · ' + calc.phase + ' · Луна в ' + calc.sign; chip.classList.add('kz-pulse'); setTimeout(function () { chip.classList.remove('kz-pulse'); }, 450); }
    var leaves = document.querySelectorAll('body *');
    for (var n = 0; n < leaves.length; n++) {
      var el = leaves[n]; if (el.children.length || el.closest('.kz-nav')) { continue; }
      var tx = el.textContent;
      if (/лунный день\s*\d+/i.test(tx)) { el.textContent = tx.replace(/(лунный день\s*)\d+/i, '$1' + day); tx = el.textContent; }
      if (state.mode === 'auto') {
        if (/возраст\s*\d+д/i.test(tx)) { el.textContent = tx.replace(/(возраст\s*)[^·%]+/, '$1' + calc.ageText + ' '); tx = el.textContent; }
        if (/видимость\s*[\d,]+/i.test(tx)) { el.textContent = tx.replace(/(видимость\s*)[\d,]+\s*%?/, '$1' + calc.illumText); }
      }
    }
  }
  if (!inFrame) {
    var isLib = /\/library\//.test(location.pathname);
    var sceneHref = isLib ? '../scene.html' : 'scene.html';
    var libHref = isLib ? 'index.html' : 'library/index.html';
    var nav = document.createElement('nav'); nav.className = 'kz-nav'; nav.setAttribute('aria-label', 'Навигация LunoXod');
    nav.innerHTML = '<a class="kz-brand" href="' + (isLib ? '../' : 'index.html') + '">LunoXod</a>' +
      '<span class="kz-tabs"><a class="kz-tab" href="' + sceneHref + '"' + (isLib ? '' : ' aria-current="page"') + '>Сцена</a>' +
      '<a class="kz-tab" href="' + libHref + '"' + (isLib ? ' aria-current="page"' : '') + '>Библиотека</a></span>' +
      '<span class="kz-chip" id="kz-chip"></span>' +
      '<button class="kz-btn" id="kz-today" type="button" title="Вернуться к сегодняшнему лунному дню">Сегодня</button>';
    document.body.insertAdjacentElement('afterbegin', nav);
    document.body.classList.add('kz-has-nav');
    document.getElementById('kz-today').addEventListener('click', function () { state = { mode: 'auto' }; writeState(state); apply(); broadcast(); });
  }
  document.addEventListener('change', function (e) {
    if (!e.isTrusted) { return; }
    var t = e.target;
    if (t.tagName === 'SELECT' && t.options.length >= 29) { state = { mode: 'manual', day: parseInt(t.value, 10) || (t.selectedIndex + 1) }; writeState(state); apply(); broadcast(); }
    else if (t.type === 'range' && isDayRange(t)) { state = { mode: 'manual', day: parseInt(t.value, 10) }; writeState(state); broadcast(); }
  }, true);
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null; if (!a) { return; }
    var h = a.getAttribute('href') || '';
    if (inFrame && /library\/(index\.html)?$/.test(h)) { e.preventDefault(); parent.postMessage({ type: 'kz-nav', view: 'library' }, '*'); }
    else if (inFrame && /scene\.html$/.test(h)) { e.preventDefault(); parent.postMessage({ type: 'kz-nav', view: 'scene' }, '*'); }
    var b = e.target.closest ? e.target.closest('button') : null;
    if (b && /звук/i.test(b.textContent)) { setTimeout(function () { try { parent.postMessage({ type: 'kz-sound-state', muted: b.getAttribute('aria-pressed') === 'true' || /выкл|mute/i.test(b.textContent) }, '*'); } catch (err) {} }, 60); }
  }, true);
  window.addEventListener('message', function (e) {
    var m = e.data || {};
    if (m.type === 'kz-day') { state = { mode: m.mode, day: m.day }; apply(); }
    if (m.type === 'kz-sound') { var bs = document.querySelectorAll('button'); for (var i = 0; i < bs.length; i++) { if (/звук/i.test(bs[i].textContent)) { var cur = bs[i].getAttribute('aria-pressed') === 'true' || /выкл|mute/i.test(bs[i].textContent); if (cur !== !!m.muted) { bs[i].click(); } break; } } }
  });
  window.addEventListener('storage', function (e) { if (e.key === KEY) { state = readState(); apply(); } });
  window.KZUnify = { apply: apply, calc: calc, set: function (d, m) { state = { mode: m, day: d }; writeState(state); apply(); broadcast(); } };
  apply(); broadcast();
})();