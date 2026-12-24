/* 시설 계산기 (브라우저에서만 계산 — 바깥 호출 없음) */
(function () {
  'use strict';
  var AW = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
  var BR = [15, 16, 20, 25, 30, 32, 40, 50, 60, 63, 75, 80, 100, 125,   /* (12/21) 현장에 흔한 IEC 계열(16·25·32·63·80 A, 소형 배선용 차단기)도 넣음 */ 150, 175, 200, 225, 250, 300, 350, 400, 500, 600, 630, 700, 800, 1000, 1200];
  function vdrop(k, l, i, a) { return k * l * i / (1000 * a); }
  function needA(k, l, i, e) { var x = k * l * i / (1000 * e); for (var j = 0; j < AW.length; j++) if (AW[j] >= x - 1e-9) return { min: x, pick: AW[j] }; return { min: x, pick: 0 }; }
  function loadI(ph, pkw, v, pf) { return pkw * 1000 / ((ph === 3 ? Math.sqrt(3) : 1) * v * pf); }
  function pickBr(x) { for (var j = 0; j < BR.length; j++) if (BR[j] >= x - 1e-9) return BR[j]; return 0; }
  var C = { vdrop: vdrop, needA: needA, loadI: loadI, pickBr: pickBr, AW: AW, BR: BR };
  if (typeof module !== 'undefined' && module.exports) { module.exports = C; return; }
  var D = document, $ = function (id) { return D.getElementById(id); };
  function n(id) { var t = String($(id).value || '').replace(/,/g, '.').replace(/\s/g, ''); var x = parseFloat(t); return /^[0-9]*\.?[0-9]+$/.test(t) && isFinite(x) ? x : NaN; }
  function f(x, d) { return (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d); }
  function show(el, ok, html) { el.className = 'co' + (ok ? '' : ' bad'); el.innerHTML = html; }
  function bind(form, fn) { form.addEventListener('input', fn); form.addEventListener('change', fn); form.addEventListener('submit', function (e) { e.preventDefault(); fn(); }); fn(); }
  // 칸마다 맞는 안내 — 빈 칸·숫자 아님·0 이하를 따로 말한다
  function raw(id) { return String($(id).value || '').replace(/,/g, '.').replace(/\s/g, ''); }
  function why(id, name) {   // 0보다 큰 숫자면 '' , 아니면 안내 글
    var t = raw(id), x = n(id);
    if (!t) return name[0] + ' 넣어 주세요';
    if (x > 0) return '';
    if (!isFinite(x) && !/^[-+]?[0-9]*\.?[0-9]+$/.test(t)) return name[1] + ' 숫자만 넣어 주세요';
    return name[2] + ' 0보다 크게 넣어 주세요';
  }
  function first(list) { for (var j = 0; j < list.length; j++) { var w = why(list[j][0], list[j][1]); if (w) return w; } return ''; }
  var NV = ['전압을', '전압에', '전압은'], NI = ['전류를', '전류에', '전류는'], NL = ['길이를', '길이에', '길이는'], NP = ['허용 %를', '허용 %에', '허용 %는'];
  var vd = $('vd');
  if (vd) bind(vd, function () {
    var k = n('vd-k'), v = n('vd-v'), i = n('vd-i'), l = n('vd-l'), a = n('vd-a'), p = n('vd-p');
    var w = first([['vd-v', NV], ['vd-i', NI], ['vd-l', NL]]);
    if (w || !(k > 0 && a > 0)) show($('vd-out'), false, w || '배전 방식과 전선 굵기를 골라 주세요');
    else {
      var e = vdrop(k, l, i, a);
      if (v - e <= 0) show($('vd-out'), false, '전압강하가 전압보다 커요 — 값을 다시 확인해 주세요<small>계산값 ' + f(e, 1) + ' V (넣은 전압 ' + f(v, 1) + ' V)</small>');
      else show($('vd-out'), true, '전압강하 ' + f(e, 2) + ' V · ' + f(e / v * 100, 2) + ' %<small>끝 전압 약 ' + f(v - e, 1) + ' V</small>');
    }
    var w2 = w || first([['vd-p', NP]]);
    if (!w2 && p >= 100) w2 = '허용 %는 100보다 작게 넣어 주세요';
    if (w2 || !(k > 0)) show($('vd-need'), false, w2 || '배전 방식을 골라 주세요');
    else { var r = needA(k, l, i, v * p / 100); show($('vd-need'), !!r.pick, r.pick ? '필요한 굵기 ' + r.pick + ' mm² 이상<small>계산값 ' + f(r.min, 2) + ' mm² → 표준 굵기 중 그 이상인 가장 작은 것</small>' : '300 mm² 로도 모자라요 (계산값 ' + f(r.min, 1) + ' mm²) — 병렬 배선·전압·경로를 다시 검토하세요'); }
  });
  var bk = $('bk');
  if (bk) bind(bk, function () {
    var ph = n('bk-ph'), p = n('bk-p'), v = n('bk-v'), pf = n('bk-pf'), m = n('bk-m');
    var w = first([['bk-p', ['부하 용량을', '부하 용량에', '부하 용량은']], ['bk-v', NV], ['bk-pf', ['역률을', '역률에', '역률은']], ['bk-m', ['여유율을', '여유율에', '여유율은']]]);
    if (!w && pf > 1) w = '역률은 0보다 크고 1 이하로 넣어 주세요 (보통 0.8~1)';
    if (!w && m < 1) w = '여유율은 1 이상으로 넣어 주세요 (보통 1.25)';
    if (w) return show($('bk-out'), false, w);
    var I = loadI(ph, p, v, pf), x = I * m, b = pickBr(x);
    show($('bk-out'), !!b, '부하 전류 ' + f(I, 1) + ' A' + (b ? ' → 표준 정격 ' + b + ' A' : ' → 1200 A 를 넘어요') + '<small>' + f(I, 1) + ' A × 여유율 ' + m + ' = ' + f(x, 1) + ' A 이상</small>');
  });
})();
